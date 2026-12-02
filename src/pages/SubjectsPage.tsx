import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SUBJECTS } from '../data/subjectsMeta';
import type { SubjectCategory } from '../types/curriculum';
import { useAuth } from '../context/AuthContext';

export function SubjectsPage() {
  const [filter, setFilter] = useState<'ALL' | SubjectCategory>('ALL');
  const [query, setQuery] = useState('');
  const { progress } = useAuth();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      const catMatch = filter === 'ALL' || s.category === filter;
      const textMatch =
        !q ||
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [filter, query]);

  const getCompletedTopicsCount = (code: string) => {
    let count = 0;
    for (const [key, list] of Object.entries(progress.completedTopics)) {
      if (key.startsWith(`${code.toUpperCase()}:`)) {
        count += list.length;
      }
    }
    return count;
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              VTU ECE · 5th Semester · 2022 Scheme
            </p>
            <h1 className="text-3xl font-bold text-slate-950 dark:text-white mt-1">
              Subject Selection Directory
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Select any of the {SUBJECTS.length} VTU 5th-semester 2022 Scheme subjects below to view its syllabus modules or lab
              experiments and open dedicated handwritten notes pages.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search code or subject..."
                className="w-full sm:w-64 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
              {(['ALL', 'Core', 'Elective', 'Laboratory'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    filter === cat
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat === 'ALL' ? `All (${SUBJECTS.length})` : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((subj) => {
            const doneTopics = getCompletedTopicsCount(subj.code);
            return (
              <div
                key={subj.code}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between"
              >
                {subj.coverImage && (
                  <div className="h-40 w-full bg-[#0B1F3A] overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={subj.coverImage}
                      alt={subj.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-code text-xs font-semibold text-blue-700 dark:text-cyan-400">
                      {subj.code} · {subj.category} · {subj.credits} Credits · {subj.totalUnits} {subj.unitLabel}s
                    </p>
                    <h2 className="text-xl font-bold text-slate-950 dark:text-white mt-2">
                      {subj.name}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {subj.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {doneTopics > 0 ? `${doneTopics} topics completed` : `${subj.scheme} Ready`}
                    </span>

                    <Link
                      to={`/subjects/${subj.code}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Select {subj.unitLabel}s
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
