import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import type { MCQItem } from '../types/curriculum';

interface MCQQuizProps {
  mcqs: MCQItem[];
  moduleKey: string;
}

export function MCQQuiz({ mcqs, moduleKey }: MCQQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setSubmitted(false);
    setScore(0);
    setCompleted(false);
  }, [moduleKey]);

  if (!mcqs || mcqs.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
        Practice MCQs for this module will be updated soon.
      </div>
    );
  }

  const current = mcqs[currentIdx];

  const handleSubmit = () => {
    if (selectedIdx === null || submitted) return;
    setSubmitted(true);
    if (selectedIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= mcqs.length) {
      setCompleted(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setSubmitted(false);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setSubmitted(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const pct = Math.round((score / mcqs.length) * 100);
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Quiz Summary</p>
        <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
          Score: {score} / {mcqs.length} ({pct}%)
        </h4>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
          {pct >= 75
            ? 'Strong command of this module. Review any missed concepts or proceed to the next module.'
            : 'Review the explanations and important formulas above, then retake the quiz to reinforce accuracy.'}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-700 hover:bg-blue-800 text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          Question {currentIdx + 1} of {mcqs.length}
        </span>
        <span className="text-xs font-semibold text-blue-700 dark:text-cyan-400 tabular-nums">
          Current Score: {score} / {mcqs.length}
        </span>
      </div>

      <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-4 leading-snug">
        {current.question}
      </h4>

      <div className="mt-4 space-y-2.5">
        {current.options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrect = idx === current.correctIndex;

          let optionStyle =
            'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 hover:border-blue-400 dark:hover:border-cyan-500 text-slate-800 dark:text-slate-200';
          if (submitted) {
            if (isCorrect) {
              optionStyle =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
            } else if (isSelected && !isCorrect) {
              optionStyle =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else {
              optionStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/40 text-slate-500 dark:text-slate-500';
            }
          } else if (isSelected) {
            optionStyle =
              'border-blue-600 dark:border-cyan-400 bg-blue-50 dark:bg-cyan-950/40 text-blue-950 dark:text-cyan-100';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={submitted}
              onClick={() => setSelectedIdx(idx)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between gap-3 ${optionStyle}`}
            >
              <span>
                <span className="font-mono-code mr-2.5 text-xs opacity-75">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </span>
              {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
              {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {selectedIdx === current.correctIndex ? 'Correct Answer' : `Incorrect — Correct Option: ${String.fromCharCode(65 + current.correctIndex)}`}
          </p>
          <p className="text-slate-600 dark:text-slate-300 mt-1">{current.explanation}</p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart Quiz
        </button>

        {!submitted ? (
          <button
            type="button"
            disabled={selectedIdx === null}
            onClick={handleSubmit}
            className="px-5 py-2 rounded-lg text-sm font-medium bg-blue-700 hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors"
          >
            Submit Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-medium bg-cyan-600 hover:bg-cyan-700 text-white transition-colors"
          >
            {currentIdx + 1 >= mcqs.length ? 'View Results' : 'Next Question'}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
