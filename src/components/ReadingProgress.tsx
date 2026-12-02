import React from 'react';

interface ReadingProgressProps {
  completedCount: number;
  totalCount: number;
}

export function ReadingProgress({ completedCount, totalCount }: ReadingProgressProps) {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5">
      <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
        <span>Reading Progress</span>
        <span className="tabular-nums font-semibold text-blue-700 dark:text-cyan-400">
          {completedCount}/{totalCount} ({percentage}%)
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-700 to-cyan-500 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
