import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { getModulesForSubject, getSubjectByCode } from '../data/curriculumIndex';
import type { Subject } from '../types/curriculum';
import { useAuth } from '../context/AuthContext';

interface ModuleSummary {
  id: string;
  moduleNumber: number;
  unitLabel: 'Module' | 'Experiment';
  title: string;
  introduction: string;
  topicCount: number;
  topics: { id: string; number: string; title: string }[];
}

export function SubjectDetailPage() {
  const { subjectCode = '' } = useParams<{ subjectCode: string }>();
  const { progress } = useAuth();

  const fallbackSubject = getSubjectByCode(subjectCode);
  const fallbackModules: ModuleSummary[] = getModulesForSubject(subjectCode).map((m) => ({
    id: m.id,
    moduleNumber: m.moduleNumber,
    unitLabel: m.unitLabel,
    title: m.title,
    introduction: m.introduction,
    topicCount: m.topics.length,
    topics: m.topics.map((t) => ({ id: t.id, number: t.number, title: t.title })),
  }));

  const [subject, setSubject] = useState<Subject | undefined>(fallbackSubject);
  const [modules, setModules] = useState<ModuleSummary[]>(fallbackModules);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/subjects/${encodeURIComponent(subjectCode)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Not found'))))
      .then((data) => {
        if (!active) return;
        setSubject(data.subject);
        setModules(data.modules);
      })
      .catch(() => {
        if (!active) return;
        setSubject(getSubjectByCode(subjectCode));
        setModules(
          getModulesForSubject(subjectCode).map((m) => ({
            id: m.id,
            moduleNumber: m.moduleNumber,
            unitLabel: m.unitLabel,
            title: m.title,
            introduction: m.introduction,
            topicCount: m.topics.length,
            topics: m.topics.map((t) => ({ id: t.id, number: t.number, title: t.title })),
          }))
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [subjectCode]);

  if (!subject && !loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center max-w-md">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Subject Not Found</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            The requested subject code "{subjectCode}" does not match the 5th Semester ECE syllabus.
          </p>
          <Link
            to="/subjects"
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Subject Selection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-8 sm:py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <Link
            to="/subjects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-400 hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Subject Selection
          </Link>

          {subject && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <p className="font-mono-code text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                    {subject.code} · {subject.category} · Semester {subject.semester} · {subject.scheme} · {subject.credits} Credits
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-2">
                    {subject.name}
                  </h1>
                  <p className="font-serif-prose text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-3xl leading-relaxed">
                    {subject.description}
                  </p>
                </div>

                <a
                  href={subject.vtugoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-700 dark:text-cyan-400" />
                  VTUGO Reference Portal
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Module / Experiment Selection Buttons */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {subject?.category === 'Laboratory'
                ? 'Practical Learning Units (Lab Experiments)'
                : 'Select a Module to Open Notes'}
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {modules.length} {subject?.unitLabel || 'Module'}s Available
            </span>
          </div>

          <div className="grid gap-4">
            {modules.map((mod) => {
              const key = `${subjectCode.toUpperCase()}:${mod.moduleNumber}`;
              const completedTopics = progress.completedTopics[key] || [];
              const pct =
                mod.topicCount > 0 ? Math.round((completedTopics.length / mod.topicCount) * 100) : 0;

              return (
                <Link
                  key={mod.id}
                  to={`/subjects/${subjectCode.toUpperCase()}/modules/${mod.moduleNumber}`}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 hover:border-blue-600 dark:hover:border-cyan-400 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono-code font-bold text-blue-700 dark:text-cyan-400">
                        {mod.unitLabel.toUpperCase()} {mod.moduleNumber}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {mod.topicCount} {mod.topicCount === 1 ? 'Topic' : 'Topics'}
                      </span>
                      {completedTopics.length > 0 && (
                        <>
                          <span aria-hidden="true" className="text-slate-400">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
                            {pct}% Completed
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                      {mod.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {mod.introduction}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                      Topics: {mod.topics.map((t) => `${t.number} ${t.title}`).join(' · ')}
                    </p>
                  </div>

                  <div className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-blue-700 group-hover:bg-blue-700 dark:group-hover:bg-cyan-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0">
                    <BookOpen className="w-4 h-4" />
                    Open {mod.unitLabel} {mod.moduleNumber} Notes
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
