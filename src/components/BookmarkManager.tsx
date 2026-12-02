import React from 'react';
import { Bookmark, FileText } from 'lucide-react';
import type { TopicNote } from '../types/curriculum';

interface BookmarkManagerProps {
  bookmarkedTopics: TopicNote[];
  bookmarkedPages: number[];
  onSelectTopic: (topicId: string) => void;
  onSelectPage: (pageNumber: number) => void;
  onTogglePageBookmark: (pageNumber: number) => void;
}

export function BookmarkManager({
  bookmarkedTopics,
  bookmarkedPages,
  onSelectTopic,
  onSelectPage,
  onTogglePageBookmark,
}: BookmarkManagerProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
          Bookmarked Pages ({bookmarkedPages.length})
        </h3>
        {bookmarkedPages.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pin notebook pages for fast exam revision.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {bookmarkedPages.map((pg) => (
              <div key={pg} className="inline-flex items-center rounded-md border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 overflow-hidden">
                <button
                  type="button"
                  onClick={() => onSelectPage(pg)}
                  className="px-2.5 py-1 text-xs font-semibold text-rose-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-900/50 tabular-nums"
                >
                  Page {pg}
                </button>
                <button
                  type="button"
                  onClick={() => onTogglePageBookmark(pg)}
                  aria-label={`Remove bookmark for Page ${pg}`}
                  className="px-1.5 py-1 text-[10px] text-rose-700 dark:text-rose-300 hover:bg-rose-200/70 dark:hover:bg-rose-900/70"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Bookmark className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          Bookmarked Topics ({bookmarkedTopics.length})
        </h3>
        {bookmarkedTopics.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bookmark any topic while reading to pin it here.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {bookmarkedTopics.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => onSelectTopic(t.id)}
                  className="text-left text-xs font-medium text-blue-700 dark:text-cyan-400 hover:underline"
                >
                  {t.number} {t.title}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
