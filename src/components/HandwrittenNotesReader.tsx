import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Copy,
  ExternalLink,
  FileWarning,
  Layers,
  ScrollText,
} from 'lucide-react';
import type { ModuleData, TopicNote, VerbatimPdfLine, VerbatimPdfPage } from '../types/curriculum';
import { NotebookPage } from './NotebookPage';
import { DiagramViewer } from './DiagramViewer';
import { FormulaViewer } from './FormulaViewer';
import { MCQQuiz } from './MCQQuiz';
import { ResourceCard } from './ResourceCard';

interface HandwrittenNotesReaderProps {
  moduleData: ModuleData;
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  searchQuery: string;
  fontScale: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  viewAllPages: boolean;
  onToggleViewAllPages: (viewAll: boolean) => void;
  onTotalPagesChange?: (total: number) => void;
  isCompleted: (topicId: string) => boolean;
  isBookmarked: (topicId: string) => boolean;
  isPageBookmarked: (pageNumber: number) => boolean;
  onToggleCompleted: (topicId: string) => void;
  onToggleBookmarked: (topicId: string) => void;
  onTogglePageBookmarked: (pageNumber: number) => void;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === trimmed.toLowerCase() ? (
          <mark
            key={i}
            className="bg-amber-300/80 dark:bg-cyan-700/75 text-slate-950 dark:text-white px-0.5 rounded"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function VerbatimLineBlock({ line, query }: { line: VerbatimPdfLine; query: string }) {
  switch (line.kind) {
    case 'heading':
      return (
        <h4 className="font-handwriting text-xl sm:text-2xl font-bold ink-red underline decoration-rose-400/70 decoration-2 underline-offset-4 pt-2">
          <HighlightedText text={line.text} query={query} />
        </h4>
      );
    case 'subheading':
      return (
        <h5 className="font-handwriting text-lg font-bold ink-black underline decoration-blue-400/70 underline-offset-4 pt-1">
          <HighlightedText text={line.text} query={query} />
        </h5>
      );
    case 'formula':
      return (
        <div className="my-1.5 rounded-md border border-emerald-700/40 dark:border-emerald-400/40 bg-emerald-50/70 dark:bg-emerald-950/35 px-3.5 py-2 font-mono-code text-sm sm:text-base font-semibold ink-green overflow-x-auto">
          <HighlightedText text={line.text} query={query} />
        </div>
      );
    case 'keyword':
      return (
        <p className="font-handwriting text-base sm:text-lg font-bold ink-red leading-[32px]">
          <HighlightedText text={line.text} query={query} />
        </p>
      );
    case 'table':
      return (
        <pre className="font-mono-code text-xs sm:text-sm ink-black bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 rounded px-3 py-1.5 overflow-x-auto whitespace-pre-wrap">
          <HighlightedText text={line.text} query={query} />
        </pre>
      );
    default:
      return (
        <p className="font-handwriting text-lg sm:text-[19px] ink-blue leading-[32px]">
          <HighlightedText text={line.text} query={query} />
        </p>
      );
  }
}

export function HandwrittenNotesReader({
  moduleData,
  activeTopicId,
  onSelectTopic,
  searchQuery,
  fontScale,
  currentPage,
  onPageChange,
  viewAllPages,
  onToggleViewAllPages,
  onTotalPagesChange,
  isCompleted,
  isBookmarked,
  isPageBookmarked,
  onToggleCompleted,
  onToggleBookmarked,
  onTogglePageBookmarked,
}: HandwrittenNotesReaderProps) {
  const [marksFilter, setMarksFilter] = useState<'ALL' | 2 | 5 | 10>('ALL');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [copiedTopicId, setCopiedTopicId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasVerbatimPdf = Boolean(moduleData.verbatimPages && moduleData.verbatimPages.length > 0);

  // Unpublished state
  if (moduleData.published === false) {
    return (
      <NotebookPage
        pageNumber={1}
        totalPages={1}
        subjectCode={moduleData.subjectCode}
        unitTitle={`${moduleData.unitLabel} ${moduleData.moduleNumber}`}
        isBookmarked={false}
        onToggleBookmark={() => {}}
      >
        <div className="py-6 space-y-4">
          <p className="font-handwriting text-2xl font-bold ink-red">
            Study materials will be updated soon.
          </p>
          <p className="font-handwriting text-lg ink-blue leading-relaxed">
            This module is currently awaiting content verification before publication. You can check the official external syllabus portal in the meantime.
          </p>
          <a
            href={moduleData.sourcePdfUrl || moduleData.vtugoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Visit VTUGO Reference Link
          </a>
        </div>
      </NotebookPage>
    );
  }

  const matchesTopicSearch = (topic: TopicNote) => {
    if (!normalizedQuery) return true;
    const blob = [
      topic.title,
      topic.summary,
      ...topic.explanation,
      ...topic.terminology,
      ...topic.definitions.map((d) => `${d.term} ${d.definition}`),
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(normalizedQuery);
  };

  const matchesVerbatimSearch = (vp: VerbatimPdfPage) => {
    if (!normalizedQuery) return true;
    return vp.rawText.toLowerCase().includes(normalizedQuery);
  };

  const filteredTopics = moduleData.topics.filter(matchesTopicSearch);
  const filteredVerbatimPages = (moduleData.verbatimPages || []).filter(matchesVerbatimSearch);

  // Build ordered logical Notebook Pages:
  // If processed PDF verbatimPages exist, each PDF page becomes its own exact NotebookPage,
  // followed by supplementary Diagrams/Formulas/Exam Qs/MCQs/Resources pages.
  // Otherwise, Page 1..K = each topic, plus Formula Sheet Page, Exam Bank Page, Quiz & Resources Page.
  type PageDescriptor =
    | { kind: 'verbatim'; page: VerbatimPdfPage }
    | { kind: 'topic'; topic: TopicNote; isFirstPage: boolean }
    | { kind: 'formulas' }
    | { kind: 'questions' }
    | { kind: 'practice' };

  const logicalPages = useMemo<PageDescriptor[]>(() => {
    const list: PageDescriptor[] = [];
    if (hasVerbatimPdf) {
      filteredVerbatimPages.forEach((vp) => list.push({ kind: 'verbatim', page: vp }));
    } else {
      filteredTopics.forEach((topic, idx) =>
        list.push({ kind: 'topic', topic, isFirstPage: idx === 0 })
      );
    }
    if (!normalizedQuery || moduleData.formulas.length > 0) {
      list.push({ kind: 'formulas' });
    }
    if (!normalizedQuery || moduleData.examQuestions.length > 0) {
      list.push({ kind: 'questions' });
    }
    list.push({ kind: 'practice' });
    return list;
  }, [hasVerbatimPdf, filteredVerbatimPages, filteredTopics, normalizedQuery, moduleData.formulas.length, moduleData.examQuestions.length]);

  const totalPages = Math.max(1, logicalPages.length);
  React.useEffect(() => {
    onTotalPagesChange?.(totalPages);
  }, [totalPages, onTotalPagesChange]);

  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const pagesToRender = viewAllPages
    ? logicalPages.map((desc, idx) => ({ desc, pageNum: idx + 1 }))
    : logicalPages[safeCurrentPage - 1]
    ? [{ desc: logicalPages[safeCurrentPage - 1], pageNum: safeCurrentPage }]
    : [];

  const activeIndex = moduleData.topics.findIndex((t) => t.id === activeTopicId);
  const prevTopic = activeIndex > 0 ? moduleData.topics[activeIndex - 1] : null;
  const nextTopic =
    activeIndex >= 0 && activeIndex < moduleData.topics.length - 1
      ? moduleData.topics[activeIndex + 1]
      : null;

  const filteredQuestions = moduleData.examQuestions.filter(
    (q) => marksFilter === 'ALL' || q.marks === marksFilter
  );

  const copyTopicNotes = async (topic: TopicNote) => {
    const plain = [
      `${topic.number} ${topic.title}`,
      topic.summary,
      '',
      ...topic.explanation,
      '',
      ...topic.definitions.map((d) => `${d.term}: ${d.definition}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(plain);
      setCopiedTopicId(topic.id);
      setTimeout(() => setCopiedTopicId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-6" style={{ fontSize: `${fontScale}%` }}>
      {/* Authoritative Source & Page Navigation Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
          <p className="font-semibold text-slate-900 dark:text-white">
            {hasVerbatimPdf
              ? `Verbatim Original PDF Notebook (${moduleData.verificationStatus || 'Original PDF verified'})`
              : 'Handwritten Syllabus Engineering Notebook'}
          </p>
          <p>
            Source:{' '}
            <a
              href={moduleData.sourcePdfUrl || moduleData.vtugoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 dark:text-cyan-400 hover:underline font-medium"
            >
              vtugo.in/notes/ece/5th-sem
            </a>
            {moduleData.sourceAttribution ? ` · ${moduleData.sourceAttribution}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleViewAllPages(!viewAllPages)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
              viewAllPages
                ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-cyan-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {viewAllPages ? <Layers className="w-3.5 h-3.5" /> : <ScrollText className="w-3.5 h-3.5" />}
            {viewAllPages ? 'Paged Notebook View' : 'Continuous All Pages'}
          </button>

          {!viewAllPages && (
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 py-1 text-xs">
              <button
                type="button"
                disabled={safeCurrentPage <= 1}
                onClick={() => onPageChange(Math.max(1, safeCurrentPage - 1))}
                aria-label="Previous notebook page"
                className="p-1 disabled:opacity-40 hover:text-blue-700 dark:hover:text-cyan-400"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <label className="sr-only" htmlFor="notebook-page-jump">
                Jump to page number
              </label>
              <input
                id="notebook-page-jump"
                type="number"
                min={1}
                max={totalPages}
                value={safeCurrentPage}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val) && val >= 1 && val <= totalPages) {
                    onPageChange(val);
                  }
                }}
                className="w-11 text-center font-mono-code bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded py-0.5 text-slate-900 dark:text-white tabular-nums"
              />
              <span className="text-slate-500 dark:text-slate-400 font-mono-code tabular-nums pr-1">
                / {totalPages}
              </span>
              <button
                type="button"
                disabled={safeCurrentPage >= totalPages}
                onClick={() => onPageChange(Math.min(totalPages, safeCurrentPage + 1))}
                aria-label="Next notebook page"
                className="p-1 disabled:opacity-40 hover:text-blue-700 dark:hover:text-cyan-400"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Render Logical Notebook Pages */}
      {pagesToRender.length === 0 ? (
        <NotebookPage
          pageNumber={1}
          totalPages={1}
          subjectCode={moduleData.subjectCode}
          unitTitle={moduleData.title}
          isBookmarked={false}
          onToggleBookmark={() => {}}
        >
          <p className="font-handwriting text-lg ink-red">
            No notebook lines match "{searchQuery}". Clear search to view all pages.
          </p>
        </NotebookPage>
      ) : (
        pagesToRender.map(({ desc, pageNum }) => {
          if (desc.kind === 'verbatim') {
            const vp = desc.page;
            return (
              <NotebookPage
                key={`vp-${vp.pageNumber}`}
                pageNumber={pageNum}
                totalPages={totalPages}
                subjectCode={moduleData.subjectCode}
                unitTitle={`${moduleData.unitLabel} ${moduleData.moduleNumber} · Source PDF Page ${vp.pageNumber}`}
                sourceLabel={
                  vp.extractionMethod === 'ocr-tesseract'
                    ? `OCR Verified (${Math.round(vp.ocrConfidence || 0)}%)`
                    : vp.extractionMethod === 'scanned-image-fallback'
                    ? 'Original Scanned Page'
                    : 'Exact Verbatim Extraction'
                }
                isBookmarked={isPageBookmarked(pageNum)}
                onToggleBookmark={() => onTogglePageBookmarked(pageNum)}
              >
                {vp.extractionMethod === 'scanned-image-fallback' && vp.fallbackImageUrl ? (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-amber-400/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
                      <FileWarning className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        OCR confidence was below threshold for this scanned page, so the original PDF page image is preserved directly without guessing text.
                      </span>
                    </div>
                    <img
                      src={vp.fallbackImageUrl}
                      alt={`Original PDF Page ${vp.pageNumber}`}
                      referrerPolicy="no-referrer"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700"
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {vp.lines.map((line, lIdx) => (
                      <VerbatimLineBlock key={lIdx} line={line} query={searchQuery} />
                    ))}
                  </div>
                )}

                {vp.extractedDiagramUrls && vp.extractedDiagramUrls.length > 0 && (
                  <div className="space-y-3 pt-3">
                    {vp.extractedDiagramUrls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`Extracted figure from Page ${vp.pageNumber}`}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-[420px] object-contain rounded-lg border border-slate-300 dark:border-slate-700 bg-white p-2"
                      />
                    ))}
                  </div>
                )}
              </NotebookPage>
            );
          }

          if (desc.kind === 'topic') {
            const topic = desc.topic;
            const done = isCompleted(topic.id);
            const saved = isBookmarked(topic.id);
            const topicDiagrams = moduleData.diagrams.filter((d) => d.topicId === topic.id);

            return (
              <NotebookPage
                key={topic.id}
                pageNumber={pageNum}
                totalPages={totalPages}
                subjectCode={moduleData.subjectCode}
                unitTitle={`${moduleData.unitLabel} ${moduleData.moduleNumber} – ${moduleData.title}`}
                sourceLabel={`Topic ${topic.number}`}
                isBookmarked={isPageBookmarked(pageNum)}
                onToggleBookmark={() => onTogglePageBookmarked(pageNum)}
              >
                {desc.isFirstPage && (
                  <div className="pb-4 border-b border-blue-200/70 dark:border-slate-700/70">
                    <p className="font-handwriting text-xl font-bold ink-red underline decoration-rose-400/80 underline-offset-4">
                      {moduleData.unitLabel} {moduleData.moduleNumber} Introduction
                    </p>
                    <p className="font-handwriting text-lg ink-black mt-2 leading-[32px]">
                      <HighlightedText text={moduleData.introduction} query={searchQuery} />
                    </p>
                  </div>
                )}

                <article id={topic.id} className="scroll-mt-24 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-3 border-b border-dashed border-blue-300/70 dark:border-slate-700">
                    <div>
                      <p className="font-mono-code text-xs font-bold ink-red">
                        Topic {topic.number}
                      </p>
                      <h3 className="font-handwriting text-2xl sm:text-[26px] font-bold ink-red underline decoration-rose-400/70 underline-offset-4 mt-0.5">
                        <HighlightedText text={topic.title} query={searchQuery} />
                      </h3>
                      <p className="font-handwriting text-base sm:text-lg font-bold ink-black mt-1">
                        <HighlightedText text={topic.summary} query={searchQuery} />
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => void copyTopicNotes(topic)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {copiedTopicId === topic.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        {copiedTopicId === topic.id ? 'Copied' : 'Copy'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleBookmarked(topic.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                          saved
                            ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300'
                            : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                        {saved ? 'Topic Saved' : 'Save Topic'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleCompleted(topic.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                          done
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                            : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        {done ? 'Completed' : 'Mark Done'}
                      </button>
                    </div>
                  </div>

                  {/* Blue Ink Handwritten Prose */}
                  <div className="space-y-4 max-w-[75ch]">
                    {topic.explanation.map((para, idx) => (
                      <p
                        key={idx}
                        className="font-handwriting text-lg sm:text-[19px] ink-blue leading-[32px]"
                      >
                        <HighlightedText text={para} query={searchQuery} />
                      </p>
                    ))}
                  </div>

                  {/* Diagrams Close to Topic */}
                  {topicDiagrams.length > 0 && (
                    <div className="space-y-4 pt-1">
                      {topicDiagrams.map((diag) => (
                        <DiagramViewer key={diag.id} diagram={diag} />
                      ))}
                    </div>
                  )}

                  {/* Black Ink Highlighted Definitions Box */}
                  {topic.definitions.length > 0 && (
                    <div className="rounded-lg border-2 border-slate-800/30 dark:border-slate-500/40 bg-white/75 dark:bg-slate-900/70 p-4">
                      <h4 className="font-handwriting text-lg font-bold ink-red underline underline-offset-4 mb-2">
                        Key Definitions (Exam Standard)
                      </h4>
                      <dl className="space-y-2.5">
                        {topic.definitions.map((def, idx) => (
                          <div key={idx}>
                            <dt className="font-handwriting text-base sm:text-lg font-bold ink-black">
                              • {def.term}:
                            </dt>
                            <dd className="font-handwriting text-base sm:text-lg ink-blue pl-4 leading-[30px]">
                              <HighlightedText text={def.definition} query={searchQuery} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {/* Derivations */}
                  {topic.derivations && topic.derivations.length > 0 && (
                    <div className="space-y-3">
                      {topic.derivations.map((deriv, dIdx) => (
                        <div
                          key={dIdx}
                          className="rounded-lg border-2 border-emerald-700/40 dark:border-emerald-400/40 bg-emerald-50/60 dark:bg-emerald-950/30 p-4"
                        >
                          <h4 className="font-handwriting text-lg font-bold ink-green underline underline-offset-4 mb-2">
                            Derivation: {deriv.title}
                          </h4>
                          <ol className="list-decimal list-inside space-y-1.5 font-mono-code text-xs sm:text-sm ink-black">
                            {deriv.steps.map((s, sIdx) => (
                              <li key={sIdx}>{s}</li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Green Ink Worked Example Box */}
                  {topic.workedExample && (
                    <div className="rounded-lg border-2 border-dashed border-emerald-700/50 dark:border-emerald-400/50 bg-emerald-50/65 dark:bg-emerald-950/30 p-4 sm:p-5">
                      <p className="font-handwriting text-lg font-bold ink-red">
                        Solved Numerical / Worked Example:
                      </p>
                      <p className="font-handwriting text-base sm:text-lg font-bold ink-black mt-1">
                        {topic.workedExample.problem}
                      </p>
                      <ol className="mt-2.5 space-y-1.5 font-mono-code text-xs sm:text-sm ink-blue">
                        {topic.workedExample.solutionSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                      <p className="mt-3 font-handwriting text-lg font-bold ink-green underline decoration-emerald-500/70 underline-offset-4">
                        Final Answer: {topic.workedExample.answer}
                      </p>
                    </div>
                  )}

                  {/* Applications & Red-Ink Exam Warnings */}
                  <div className="grid md:grid-cols-2 gap-4 pt-1">
                    <div className="rounded-lg border border-blue-300/70 dark:border-slate-700 bg-white/65 dark:bg-slate-900/60 p-4">
                      <h4 className="font-handwriting text-base font-bold ink-black mb-1.5">
                        Practical Applications
                      </h4>
                      <ul className="list-disc list-inside space-y-1 font-handwriting text-base ink-blue">
                        {topic.applications.map((app, idx) => (
                          <li key={idx}>{app}</li>
                        ))}
                      </ul>
                      {topic.terminology.length > 0 && (
                        <p className="mt-2.5 text-xs font-semibold ink-red">
                          Keywords: {topic.terminology.join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="rounded-lg border border-rose-300/80 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4">
                      <h4 className="font-handwriting text-base font-bold ink-red mb-1.5">
                        Exam Alert & Memory Tips
                      </h4>
                      <ul className="list-disc list-inside space-y-1 font-handwriting text-base ink-black">
                        {topic.examTips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </NotebookPage>
            );
          }

          if (desc.kind === 'formulas') {
            return (
              <NotebookPage
                key="page-formulas"
                pageNumber={pageNum}
                totalPages={totalPages}
                subjectCode={moduleData.subjectCode}
                unitTitle="Formula Sheet & Diagram Gallery"
                isBookmarked={isPageBookmarked(pageNum)}
                onToggleBookmark={() => onTogglePageBookmarked(pageNum)}
              >
                <div id="section-formulas" className="scroll-mt-24 space-y-4">
                  <h2 className="font-handwriting text-2xl font-bold ink-green underline decoration-emerald-500/70 underline-offset-4">
                    Section C · Important Formulas & Equations
                  </h2>
                  {moduleData.formulas.length === 0 ? (
                    <p className="font-handwriting text-lg ink-blue">
                      No standalone equations required in this unit.
                    </p>
                  ) : (
                    <div className="grid gap-4">
                      {moduleData.formulas.map((f) => (
                        <FormulaViewer key={f.id} formula={f} handwritten />
                      ))}
                    </div>
                  )}
                </div>

                <div id="section-diagrams" className="scroll-mt-24 space-y-4 pt-4 border-t border-blue-200/70 dark:border-slate-700">
                  <h2 className="font-handwriting text-2xl font-bold ink-red underline decoration-rose-400/70 underline-offset-4">
                    Section B · Complete Diagrams & Figures
                  </h2>
                  {moduleData.diagrams.length === 0 ? (
                    <p className="font-handwriting text-lg ink-blue">
                      Study diagrams will be updated soon.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {moduleData.diagrams.map((diag) => (
                        <DiagramViewer key={`gallery-${diag.id}`} diagram={diag} />
                      ))}
                    </div>
                  )}
                </div>
              </NotebookPage>
            );
          }

          if (desc.kind === 'questions') {
            return (
              <NotebookPage
                key="page-questions"
                pageNumber={pageNum}
                totalPages={totalPages}
                subjectCode={moduleData.subjectCode}
                unitTitle="VTU Exam Question Bank"
                isBookmarked={isPageBookmarked(pageNum)}
                onToggleBookmark={() => onTogglePageBookmarked(pageNum)}
              >
                <div id="section-questions" className="scroll-mt-24 space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 className="font-handwriting text-2xl font-bold ink-red underline decoration-rose-400/70 underline-offset-4">
                      Section D · Important VTU Exam Questions
                    </h2>

                    <div className="flex items-center gap-1 p-1 bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg no-print">
                      {(['ALL', 2, 5, 10] as const).map((m) => (
                        <button
                          key={String(m)}
                          type="button"
                          onClick={() => setMarksFilter(m)}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                            marksFilter === m
                              ? 'bg-blue-700 text-white'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {m === 'ALL' ? 'All Marks' : `${m}M`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredQuestions.map((q, idx) => {
                      const expanded = Boolean(openAnswers[q.id]);
                      return (
                        <div
                          key={q.id}
                          className="rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white/80 dark:bg-slate-900/75 p-4"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono-code text-xs font-bold ink-red tabular-nums">
                                Q{idx + 1} · {q.marks} Marks · {q.type}
                              </p>
                              <h4 className="font-handwriting text-lg font-bold ink-black mt-1">
                                {q.question}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 shrink-0 no-print"
                            >
                              {expanded ? 'Hide Answer' : 'Answer Outline'}
                              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>

                          {expanded && (
                            <ul className="mt-3 pt-2.5 border-t border-dashed border-slate-300 dark:border-slate-700 list-disc list-inside space-y-1 font-handwriting text-base ink-blue">
                              {q.answerOutline.map((line, lIdx) => (
                                <li key={lIdx}>{line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </NotebookPage>
            );
          }

          return (
            <NotebookPage
              key="page-practice"
              pageNumber={pageNum}
              totalPages={totalPages}
              subjectCode={moduleData.subjectCode}
              unitTitle="MCQ Self-Assessment & Study Materials"
              isBookmarked={isPageBookmarked(pageNum)}
              onToggleBookmark={() => onTogglePageBookmarked(pageNum)}
            >
              <div id="section-mcq" className="scroll-mt-24 space-y-4 no-print">
                <h2 className="font-handwriting text-2xl font-bold ink-red underline decoration-rose-400/70 underline-offset-4">
                  Section E · Module MCQ Practice
                </h2>
                <MCQQuiz mcqs={moduleData.mcqs} moduleKey={moduleData.id} />
              </div>

              <div id="section-resources" className="scroll-mt-24 space-y-4 pt-4 border-t border-blue-200/70 dark:border-slate-700">
                <h2 className="font-handwriting text-2xl font-bold ink-black underline decoration-blue-400/70 underline-offset-4">
                  Section F · Verified Study Materials & Source Links
                </h2>
                {moduleData.resources.length === 0 ? (
                  <p className="font-handwriting text-lg ink-red">
                    Study materials will be updated soon.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {moduleData.resources.map((res) => (
                      <ResourceCard key={res.id} resource={res} />
                    ))}
                  </div>
                )}
              </div>
            </NotebookPage>
          );
        })
      )}

      {/* Bottom Prev / Next Page & Topic Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
        {!viewAllPages ? (
          <>
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => {
                onPageChange(Math.max(1, safeCurrentPage - 1));
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Page
            </button>
            <span className="text-xs font-mono-code text-slate-500 dark:text-slate-400 tabular-nums">
              Notebook Page {safeCurrentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => {
                onPageChange(Math.min(totalPages, safeCurrentPage + 1));
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium text-white transition-colors"
            >
              Next Page
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={!prevTopic}
              onClick={() => {
                if (prevTopic) {
                  onSelectTopic(prevTopic.id);
                  document.getElementById(prevTopic.id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              {prevTopic ? `Previous: ${prevTopic.number}` : 'First Topic'}
            </button>
            <button
              type="button"
              disabled={!nextTopic}
              onClick={() => {
                if (nextTopic) {
                  onSelectTopic(nextTopic.id);
                  document.getElementById(nextTopic.id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-sm font-medium text-white"
            >
              {nextTopic ? `Next: ${nextTopic.number}` : 'End of Topics'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
