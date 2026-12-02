import React from 'react';
import { Search, X } from 'lucide-react';

interface PDFSearchProps {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  matchCount?: number;
}

export function PDFSearch({ value, onChange, placeholder, matchCount }: PDFSearchProps) {
  return (
    <div className="relative flex-1 min-w-[220px] max-w-md flex items-center gap-2">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search within module notes"
          className="w-full rounded-lg bg-white/10 border border-white/20 pl-9 pr-8 py-1.5 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {value.trim().length > 0 && typeof matchCount === 'number' && (
        <span className="text-xs font-mono-code text-cyan-300 whitespace-nowrap tabular-nums">
          {matchCount} {matchCount === 1 ? 'match' : 'matches'}
        </span>
      )}
    </div>
  );
}
