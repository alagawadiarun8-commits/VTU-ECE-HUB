import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, FlaskConical, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SUBJECTS } from '../data/subjectsMeta';

export function WelcomePage() {
  const { user } = useAuth();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      {/* Editorial Hero Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                VTU 2022 Scheme · Electronics &amp; Communication Engineering · Semester 5
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 dark:text-white mt-3 leading-tight max-w-2xl">
                {user ? `Welcome, ${user.name}` : 'Master Every 5th Semester ECE Module'}
              </h1>
              <p className="font-serif-prose text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed max-w-xl">
                Every core subject, professional elective, and digital communication laboratory unit
                organized into dedicated study pages with textbook derivations, vector diagrams,
                formulas, 2M/5M/10M exam banks, and instant MCQ drills.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/subjects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Explore All 8 Subjects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/subjects/BEC502/modules/1"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Open BEC502 Module 1
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#0B1F3A] min-h-[280px] relative">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_ece_workbench_1796193052083.jpg"
                alt="VTU ECE 5th Semester Digital Signal Processing and Communication Laboratory Bench"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                <Cpu className="w-12 h-12 text-cyan-400 mb-3" />
                <p className="text-lg font-semibold">VTU ECE 5th Semester Laboratory &amp; Theory Hub</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-6 text-white">
              <p className="text-xs font-medium text-cyan-300">
                Integrated Theory + Laboratory Study System
              </p>
              <p className="text-sm font-semibold mt-0.5">
                Oscilloscope verification, FFT signal flow, constellation mapping, and syllabus handouts
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curriculum KPI Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, val: '5 Core Subjects', sub: 'BEC501, BEC502, BEC503, BEC515A, BEC515B' },
            { icon: Layers, val: '2 Electives', sub: 'BEC515C (DSA C++) & BEC515D (Sat/Optical)' },
            { icon: FlaskConical, val: '8 Lab Units', sub: 'BECL504 Digital Communication Experiments' },
            { icon: Cpu, val: '43 Module Pages', sub: 'Notes, Diagrams, Formulas, Exam Qs & MCQs' },
          ].map((item) => (
            <div
              key={item.val}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <item.icon className="w-5 h-5 text-blue-700 dark:text-cyan-400" />
              <p className="text-lg font-bold text-slate-900 dark:text-white mt-2.5 tabular-nums">
                {item.val}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Subject Access Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Complete 5th Semester Curriculum
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Jump Directly Into Any Subject
            </h2>
          </div>
          <Link
            to="/subjects"
            className="text-sm font-semibold text-blue-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            View Filterable Subject Directory
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUBJECTS.map((subj) => (
            <Link
              key={subj.code}
              to={`/subjects/${subj.code}`}
              className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-600 dark:hover:border-cyan-400 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-mono-code text-xs font-semibold text-blue-700 dark:text-cyan-400">
                  {subj.code} · {subj.category} · {subj.totalUnits} {subj.unitLabel}s
                </p>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                  {subj.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                  {subj.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>Open {subj.unitLabel}s</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-700 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
