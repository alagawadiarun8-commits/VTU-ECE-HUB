import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { getModuleByCodeAndNumber, getSubjectByCode } from '../data/curriculumIndex';
import type { ModuleData, Subject } from '../types/curriculum';
import { TopicSidebar } from '../components/TopicSidebar';
import { HandwrittenNotesReader } from '../components/HandwrittenNotesReader';
import { OriginalPDFViewer } from '../components/OriginalPDFViewer';
import { PDFSearch } from '../components/PDFSearch';
import { BookmarkManager } from '../components/BookmarkManager';
import { useAuth } from '../context/AuthContext';

export function ModuleNotesPage() {
  const { subjectCode = '', moduleNumber = '1' } = useParams<{
    subjectCode: string;
    moduleNumber: string;
  }>();
  const num = Number(moduleNumber);

  const [subject, setSubject] = useState<Subject | undefined>(() => getSubjectByCode(subjectCode));
  const [moduleData, setModuleData] = useState<ModuleData | undefined>(() =>
    getModuleByCodeAndNumber(subjectCode, num)
  );
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'handwritten' | 'original-pdf'>('handwritten');
  const [activeTopicId, setActiveTopicId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [fontScale, setFontScale] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewAllPages, setViewAllPages] = useState(true);
  const [fullscreenReader, setFullscreenReader] = useState(false);
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);

  const {
    progress,
    isTopicCompleted,
    isTopicBookmarked,
    isPageBookmarked,
    toggleTopicCompleted,
    toggleTopicBookmarked,
    togglePageBookmarked,
  } = useAuth();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSearchQuery('');
    setCurrentPage(1);
    fetch(`/api/subjects/${encodeURIComponent(subjectCode)}/modules/${num}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Not found'))))
      .then((data) => {
        if (!active) return;
        setSubject(data.subject);
        setModuleData(data.module);
        if (data.module?.topics?.length > 0) {
          setActiveTopicId(data.module.topics[0].id);
        }
      })
      .catch(() => {
        if (!active) return;
        const localSubj = getSubjectByCode(subjectCode);
        const localMod = getModuleByCodeAndNumber(subjectCode, num);
        setSubject(localSubj);
        setModuleData(localMod);
        if (localMod?.topics?.length) {
          setActiveTopicId(localMod.topics[0].id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      active = false;
    };
  }, [subjectCode, num]);

  const searchMatchCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || !moduleData) return undefined;
    let corpus = `${moduleData.title} ${moduleData.introduction}`;
    if (moduleData.verbatimPages && moduleData.verbatimPages.length > 0) {
      corpus += ' ' + moduleData.verbatimPages.map((p) => p.rawText).join(' ');
    } else {
      corpus +=
        ' ' +
        moduleData.topics
          .map((t) => `${t.title} ${t.summary} ${t.explanation.join(' ')}`)
          .join(' ');
    }
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matches = corpus.toLowerCase().match(new RegExp(escaped, 'g'));
    return matches ? matches.length : 0;
  }, [searchQuery, moduleData]);

  if (!moduleData && !loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center max-w-md">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Study Materials Unavailable
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Study materials will be updated soon.
          </p>
          <Link
            to={`/subjects/${subjectCode.toUpperCase()}`}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Modules
          </Link>
        </div>
      </div>
    );
  }

  if (!moduleData || !subject) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Loading module notes...
        </p>
      </div>
    );
  }

  const sectionJumpLinks = [
    { id: 'section-formulas', label: 'C. Important Formulas' },
    { id: 'section-diagrams', label: 'B. Diagrams & Figures' },
    { id: 'section-questions', label: 'D. Exam Questions' },
    { id: 'section-mcq', label: 'E. MCQ Practice' },
    { id: 'section-resources', label: 'F. Study Materials' },
  ];

  const bookmarkedTopicObjs = moduleData.topics.filter((t) =>
    isTopicBookmarked(subject.code, moduleData.moduleNumber, t.id)
  );
  const progressKey = `${subject.code.toUpperCase()}:${moduleData.moduleNumber}`;
  const bookmarkedPageNumbers = (progress.bookmarkedPages || {})[progressKey] || [];

  const handleSelectTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    setViewMode('handwritten');
    setMobileLeftOpen(false);
    const topicIdx = moduleData.topics.findIndex((t) => t.id === topicId);
    if (!viewAllPages && topicIdx >= 0) {
      setCurrentPage(topicIdx + 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      document.getElementById(topicId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleSelectPage = (pageNum: number) => {
    setViewMode('handwritten');
    setViewAllPages(false);
    setCurrentPage(pageNum);
    setMobileRightOpen(false);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const downloadHref =
    moduleData.originalPdfStoragePath ||
    `/api/subjects/${encodeURIComponent(subject.code)}/modules/${moduleData.moduleNumber}/handout`;

  return (
    <div
      className={`min-h-screen bg-slate-50 dark:bg-slate-950 ${
        fullscreenReader ? 'fixed inset-0 z-50 overflow-y-auto' : ''
      }`}
    >
      {/* TOP HEADER BAR FOR MODULE NOTES */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-[#0B1F3A] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-300 font-semibold">
                <span>VTU ECE HUB</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-code">{subject.code}</span>
                <span aria-hidden="true">·</span>
                <span>{subject.name}</span>
                <span aria-hidden="true">·</span>
                <span>Semester {subject.semester}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                {moduleData.unitLabel} {moduleData.moduleNumber} – {moduleData.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <Link
                to={`/subjects/${subject.code}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to {subject.unitLabel}s
              </Link>
              <a
                href={downloadHref}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                {moduleData.originalPdfStoragePath ? 'Original PDF' : 'Study Handout'}
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Notes
              </button>
              <button
                type="button"
                onClick={() => setFullscreenReader((f) => !f)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap"
              >
                {fullscreenReader ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {fullscreenReader ? 'Exit Fullscreen' : 'Fullscreen'}
              </button>
            </div>
          </div>

          {/* Prominent View Switch (A. HANDWRITTEN NOTES | B. ORIGINAL PDF) + Search + Zoom */}
          <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 no-print">
            {/* A / B View Mode Switch */}
            <div
              role="tablist"
              aria-label="Notes presentation mode"
              className="inline-flex items-center p-1 rounded-lg bg-slate-950/60 border border-white/15 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'handwritten'}
                onClick={() => setViewMode('handwritten')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                  viewMode === 'handwritten'
                    ? 'bg-cyan-400 text-slate-950 shadow-sm'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                A. Handwritten Notes
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'original-pdf'}
                onClick={() => setViewMode('original-pdf')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                  viewMode === 'original-pdf'
                    ? 'bg-cyan-400 text-slate-950 shadow-sm'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                B. Original PDF
              </button>
            </div>

            <PDFSearch
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={`Search within ${subject.code} ${moduleData.unitLabel} ${moduleData.moduleNumber}...`}
              matchCount={searchMatchCount}
            />

            <div className="flex items-center gap-2">
              {viewMode === 'handwritten' && (
                <div className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.max(85, s - 10))}
                    aria-label="Zoom out notes text"
                    className="p-1 hover:text-cyan-300"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="tabular-nums px-1.5 font-mono-code">{fontScale}%</span>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.min(135, s + 10))}
                    aria-label="Zoom in notes text"
                    className="p-1 hover:text-cyan-300"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileLeftOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-medium whitespace-nowrap"
              >
                <PanelLeft className="w-3.5 h-3.5" />
                Topics
              </button>

              <button
                type="button"
                onClick={() => setMobileRightOpen(true)}
                className="xl:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-medium whitespace-nowrap"
              >
                <PanelRight className="w-3.5 h-3.5" />
                Quick Deck
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3-COLUMN NOTEBOOK READER LAYOUT */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDEBAR: Topic Navigation & Reading Progress */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <TopicSidebar
            topics={moduleData.topics}
            activeTopicId={activeTopicId}
            onSelectTopic={handleSelectTopic}
            isCompleted={(tid) => isTopicCompleted(subject.code, moduleData.moduleNumber, tid)}
            onToggleCompleted={(tid) =>
              toggleTopicCompleted(subject.code, moduleData.moduleNumber, tid)
            }
            sectionJumpLinks={sectionJumpLinks}
          />
        </aside>

        {/* CENTER MAIN STAGE: HANDWRITTEN NOTES OR ORIGINAL PDF */}
        <main className="lg:col-span-9 xl:col-span-6 min-w-0">
          {viewMode === 'handwritten' ? (
            <HandwrittenNotesReader
              moduleData={moduleData}
              activeTopicId={activeTopicId}
              onSelectTopic={handleSelectTopic}
              searchQuery={searchQuery}
              fontScale={fontScale}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              viewAllPages={viewAllPages}
              onToggleViewAllPages={setViewAllPages}
              onTotalPagesChange={setTotalPages}
              isCompleted={(tid) => isTopicCompleted(subject.code, moduleData.moduleNumber, tid)}
              isBookmarked={(tid) => isTopicBookmarked(subject.code, moduleData.moduleNumber, tid)}
              isPageBookmarked={(pg) => isPageBookmarked(subject.code, moduleData.moduleNumber, pg)}
              onToggleCompleted={(tid) =>
                toggleTopicCompleted(subject.code, moduleData.moduleNumber, tid)
              }
              onToggleBookmarked={(tid) =>
                toggleTopicBookmarked(subject.code, moduleData.moduleNumber, tid)
              }
              onTogglePageBookmarked={(pg) =>
                togglePageBookmarked(subject.code, moduleData.moduleNumber, pg)
              }
            />
          ) : (
            <OriginalPDFViewer subject={subject} moduleData={moduleData} />
          )}
        </main>

        {/* RIGHT SIDEBAR: Bookmarks (Pages & Topics), Important Formulas, Key Points, Quick Nav */}
        <aside className="hidden xl:block xl:col-span-3 sticky top-20 space-y-5">
          <BookmarkManager
            bookmarkedTopics={bookmarkedTopicObjs}
            bookmarkedPages={bookmarkedPageNumbers}
            onSelectTopic={handleSelectTopic}
            onSelectPage={handleSelectPage}
            onTogglePageBookmark={(pg) =>
              togglePageBookmarked(subject.code, moduleData.moduleNumber, pg)
            }
          />

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              Important Formulas
            </h3>
            {moduleData.formulas.length === 0 ? (
              <p className="text-xs text-slate-500">No formulas in this unit.</p>
            ) : (
              <ul className="space-y-2.5">
                {moduleData.formulas.map((f) => (
                  <li
                    key={f.id}
                    className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 p-2.5"
                  >
                    <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">{f.name}</p>
                    <p className="font-mono-code text-[11px] text-emerald-800 dark:text-emerald-300 mt-1 break-words">
                      {f.plainText}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              Important Definitions &amp; Key Points
            </h3>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
              {moduleData.importantPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Quick Page Jump
              </h3>
              <span className="font-mono-code text-[11px] text-slate-500 tabular-nums">
                {totalPages} pages
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => handleSelectPage(pg)}
                  className={`px-2.5 py-1 rounded text-xs font-mono-code tabular-nums border transition-colors ${
                    !viewAllPages && currentPage === pg
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {pg}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* MOBILE LEFT DRAWER */}
      {mobileLeftOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/70 flex">
          <div className="w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Topics &amp; Progress</h2>
              <button
                type="button"
                onClick={() => setMobileLeftOpen(false)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <TopicSidebar
              topics={moduleData.topics}
              activeTopicId={activeTopicId}
              onSelectTopic={handleSelectTopic}
              isCompleted={(tid) => isTopicCompleted(subject.code, moduleData.moduleNumber, tid)}
              onToggleCompleted={(tid) =>
                toggleTopicCompleted(subject.code, moduleData.moduleNumber, tid)
              }
              sectionJumpLinks={sectionJumpLinks}
            />
          </div>
        </div>
      )}

      {/* MOBILE RIGHT DRAWER */}
      {mobileRightOpen && (
        <div className="fixed inset-0 z-50 xl:hidden bg-slate-950/70 flex justify-end">
          <div className="w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full overflow-y-auto p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Quick Reference</h2>
              <button
                type="button"
                onClick={() => setMobileRightOpen(false)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <BookmarkManager
              bookmarkedTopics={bookmarkedTopicObjs}
              bookmarkedPages={bookmarkedPageNumbers}
              onSelectTopic={(tid) => {
                setMobileRightOpen(false);
                handleSelectTopic(tid);
              }}
              onSelectPage={handleSelectPage}
              onTogglePageBookmark={(pg) =>
                togglePageBookmarked(subject.code, moduleData.moduleNumber, pg)
              }
            />

            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Important Formulas
              </h3>
              <ul className="space-y-2">
                {moduleData.formulas.map((f) => (
                  <li key={f.id} className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 border border-emerald-200 dark:border-emerald-900">
                    <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">{f.name}</p>
                    <p className="font-mono-code text-[11px] text-emerald-800 dark:text-emerald-300 mt-1">{f.plainText}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Important Key Points
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                {moduleData.importantPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
