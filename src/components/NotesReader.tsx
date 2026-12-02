import React, { useState } from 'react';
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
} from 'lucide-react';
import type { ModuleData, TopicNote } from '../types/curriculum';
import { DiagramViewer } from './DiagramViewer';
import { FormulaCard } from './FormulaCard';
import { MCQQuiz } from './MCQQuiz';
import { ResourceCard } from './ResourceCard';

interface NotesReaderProps {
  moduleData: ModuleData;
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  searchQuery: string;
  fontScale: number;
  isCompleted: (topicId: string) => boolean;
  isBookmarked: (topicId: string) => boolean;
  onToggleCompleted: (topicId: string) => void;
  onToggleBookmarked: (topicId: string) => void;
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
            className="bg-cyan-200 dark:bg-cyan-800/70 text-slate-950 dark:text-white px-0.5 rounded"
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

export function NotesReader({
  moduleData,
  activeTopicId,
  onSelectTopic,
  searchQuery,
  fontScale,
  isCompleted,
  isBookmarked,
  onToggleCompleted,
  onToggleBookmarked,
}: NotesReaderProps) {
  const [marksFilter, setMarksFilter] = useState<'ALL' | 2 | 5 | 10>('ALL');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [copiedTopicId, setCopiedTopicId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (topic: TopicNote) => {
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

  const filteredTopics = moduleData.topics.filter(matchesSearch);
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
    <div className="space-y-10" style={{ fontSize: `${fontScale}%` }}>
      {/* SECTION A: COMPLETE MODULE NOTES */}
      <section id="section-notes" className="scroll-mt-24 space-y-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Section A · Complete {moduleData.unitLabel} Notes
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {moduleData.unitLabel} Introduction
          </h2>
          <p className="font-serif-prose text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
            <HighlightedText text={moduleData.introduction} query={searchQuery} />
          </p>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Original Syllabus Reference:{' '}
            <a
              href={moduleData.vtugoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 dark:text-cyan-400 hover:underline font-medium"
            >
              vtugo.in/notes/ece/5th-sem
            </a>{' '}
            · Explanations and technical diagrams authored for VTU ECE 2022 Scheme preparation.
          </p>
        </div>

        {filteredTopics.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No topics match "{searchQuery}" inside this {moduleData.unitLabel.toLowerCase()}.
            </p>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const done = isCompleted(topic.id);
            const saved = isBookmarked(topic.id);
            const topicDiagrams = moduleData.diagrams.filter((d) => d.topicId === topic.id);

            return (
              <article
                key={topic.id}
                id={topic.id}
                className="scroll-mt-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="font-mono-code text-xs font-semibold text-blue-700 dark:text-cyan-400">
                      Topic {topic.number}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                      <HighlightedText text={topic.title} query={searchQuery} />
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      <HighlightedText text={topic.summary} query={searchQuery} />
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => void copyTopicNotes(topic)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      {copiedTopicId === topic.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedTopicId === topic.id ? 'Copied' : 'Copy Notes'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmarked(topic.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                        saved
                          ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      {saved ? 'Bookmarked' : 'Bookmark'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCompleted(topic.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                        done
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      {done ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>
                </div>

                {/* Textbook Prose */}
                <div className="font-serif-prose space-y-4 text-slate-800 dark:text-slate-200 leading-relaxed max-w-[75ch]">
                  {topic.explanation.map((para, idx) => (
                    <p key={idx}>
                      <HighlightedText text={para} query={searchQuery} />
                    </p>
                  ))}
                </div>

                {/* Inline Related Diagrams close to explanation */}
                {topicDiagrams.length > 0 && (
                  <div className="space-y-4 pt-2">
                    {topicDiagrams.map((diag) => (
                      <DiagramViewer key={diag.id} diagram={diag} />
                    ))}
                  </div>
                )}

                {/* Key Definitions */}
                {topic.definitions.length > 0 && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                    <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2.5">
                      Important Definitions
                    </h4>
                    <dl className="space-y-2.5 text-sm">
                      {topic.definitions.map((def, idx) => (
                        <div key={idx}>
                          <dt className="font-semibold text-slate-900 dark:text-white">
                            {def.term}
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300 mt-0.5">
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
                        className="rounded-lg border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 p-4"
                      >
                        <h4 className="text-sm font-semibold text-blue-900 dark:text-cyan-300 mb-2">
                          Derivation: {deriv.title}
                        </h4>
                        <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {deriv.steps.map((s, sIdx) => (
                            <li key={sIdx}>{s}</li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                )}

                {/* Worked Example */}
                {topic.workedExample && (
                  <div className="rounded-lg border border-cyan-200 dark:border-cyan-900/60 bg-cyan-50/40 dark:bg-cyan-950/20 p-5">
                    <p className="text-xs font-semibold text-cyan-800 dark:text-cyan-400">
                      Worked Example
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                      {topic.workedExample.problem}
                    </p>
                    <ol className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {topic.workedExample.solutionSteps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-sm font-semibold text-blue-800 dark:text-cyan-300">
                      Result: {topic.workedExample.answer}
                    </p>
                  </div>
                )}

                {/* Terminology, Applications & Exam Tips */}
                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                    <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                      Engineering Applications
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {topic.applications.map((app, idx) => (
                        <li key={idx}>{app}</li>
                      ))}
                    </ul>
                    {topic.terminology.length > 0 && (
                      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                        Key Terms: {topic.terminology.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                    <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                      VTU Examination Focus Points
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {topic.examTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })
        )}

        {/* Previous / Next Topic Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
          <button
            type="button"
            disabled={!prevTopic}
            onClick={() => {
              if (prevTopic) {
                onSelectTopic(prevTopic.id);
                document.getElementById(prevTopic.id)?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium text-white transition-colors"
          >
            {nextTopic ? `Next: ${nextTopic.number}` : 'End of Topics'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* SECTION B: DIAGRAMS AND FIGURES INDEX */}
      <section id="section-diagrams" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Section B · Diagrams & Technical Figures
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            Complete Diagram Gallery
          </h2>
        </div>
        {moduleData.diagrams.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Study diagrams for this {moduleData.unitLabel.toLowerCase()} will be updated soon.
          </p>
        ) : (
          <div className="space-y-5">
            {moduleData.diagrams.map((diag) => (
              <DiagramViewer key={`gallery-${diag.id}`} diagram={diag} />
            ))}
          </div>
        )}
      </section>

      {/* SECTION C: IMPORTANT FORMULAS */}
      <section id="section-formulas" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Section C · Mathematical Expressions
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            Important Formulas & Equations
          </h2>
        </div>
        {moduleData.formulas.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No standalone formulas required for this unit.
          </p>
        ) : (
          <div className="grid gap-4">
            {moduleData.formulas.map((f) => (
              <FormulaCard key={f.id} formula={f} />
            ))}
          </div>
        )}
      </section>

      {/* SECTION D: IMPORTANT EXAMINATION QUESTIONS */}
      <section id="section-questions" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Section D · VTU Semester Exam Bank
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              Important Examination Questions
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg no-print">
            {(['ALL', 2, 5, 10] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  marksFilter === m
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {m === 'ALL' ? 'All Marks' : `${m} Marks`}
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
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-blue-700 dark:text-cyan-400 tabular-nums">
                      Q{idx + 1} · {q.marks} Marks · {q.type}
                    </p>
                    <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mt-1">
                      {q.question}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 no-print"
                  >
                    {expanded ? 'Hide Answer' : 'Answer Outline'}
                    {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expanded && (
                  <ul className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 list-disc list-inside space-y-1 text-sm text-slate-600 dark:text-slate-300">
                    {q.answerOutline.map((line, lIdx) => (
                      <li key={lIdx}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION E: MODULE MCQ PRACTICE */}
      <section id="section-mcq" className="scroll-mt-24 space-y-4 no-print">
        <div>
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Section E · Self-Assessment
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            {moduleData.unitLabel} MCQ Practice
          </h2>
        </div>
        <MCQQuiz mcqs={moduleData.mcqs} moduleKey={moduleData.id} />
      </section>

      {/* SECTION F: STUDY MATERIALS */}
      <section id="section-resources" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Section F · Verified Study Materials & Attribution
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            PDFs, Textbooks & External Resources
          </h2>
        </div>
        {moduleData.resources.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-600 dark:text-slate-400">
            Study materials will be updated soon.
          </div>
        ) : (
          <div className="space-y-3">
            {moduleData.resources.map((res) => (
              <ResourceCard key={res.id} resource={res} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
