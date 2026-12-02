import React from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';

interface NotebookPageProps {
  pageNumber: number;
  totalPages: number;
  subjectCode: string;
  unitTitle: string;
  sourceLabel?: string;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  children: React.ReactNode;
}

/**
 * Single ruled engineering notebook page sheet with left pink/red margin,
 * light-blue writing lines, top subject stamp, and page number footer.
 */
export function NotebookPage({
  pageNumber,
  totalPages,
  subjectCode,
  unitTitle,
  sourceLabel,
  isBookmarked,
  onToggleBookmark,
  children,
}: NotebookPageProps) {
  return (
    <section
      aria-label={`Notebook Page ${pageNumber} of ${totalPages}`}
      className="notebook-sheet rounded-xl border border-amber-200/80 dark:border-slate-700 overflow-hidden"
    >
      {/* Top Notebook Header Strip */}
      <div className="pl-9 sm:pl-16 pr-4 sm:pr-7 pt-4 pb-2.5 border-b border-blue-200/60 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono-code font-bold ink-red">
            {subjectCode}
          </span>
          <span className="text-slate-400" aria-hidden="true">·</span>
          <span className="font-handwriting text-sm font-bold ink-black truncate max-w-[260px] sm:max-w-[380px]">
            {unitTitle}
          </span>
          {sourceLabel && (
            <>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400">
                {sourceLabel}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 no-print">
          <span className="font-handwriting text-sm font-bold ink-red tabular-nums">
            Page {pageNumber} / {totalPages}
          </span>
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? `Remove bookmark on page ${pageNumber}` : `Bookmark page ${pageNumber}`}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors ${
              isBookmarked
                ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200'
                : 'border-slate-300/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            {isBookmarked ? 'Page Saved' : 'Bookmark Page'}
          </button>
        </div>
      </div>

      {/* Ruled Notebook Body (padded clear of vertical red margin line) */}
      <div className="pl-9 sm:pl-16 pr-4 sm:pr-8 py-6 space-y-6">
        {children}
      </div>

      {/* Bottom Notebook Page Number Strip */}
      <div className="pl-9 sm:pl-16 pr-4 sm:pr-7 py-2.5 border-t border-blue-200/50 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>VTU ECE HUB · Handwritten Study Notebook</span>
        <span className="font-handwriting text-sm font-bold ink-black tabular-nums">
          — {pageNumber} —
        </span>
      </div>
    </section>
  );
}
