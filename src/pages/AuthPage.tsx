import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthPage({ initialMode = 'login' }: { initialMode?: 'login' | 'signup' }) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [usn, setUsn] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login, signup, enterGuestPreview } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await signup(name, email, usn, password);
      }
      navigate('/welcome');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleStudentPreview = () => {
    enterGuestPreview();
    navigate('/welcome');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-12 bg-slate-50 dark:bg-slate-950">
      {/* Left Architectural Info Column */}
      <div className="lg:col-span-6 bg-[#0B1F3A] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-cyan-400 tracking-wide">
            Visvesvaraya Technological University · 2022 Scheme
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mt-3 leading-tight max-w-lg">
            VTU ECE HUB – 5th Semester Study &amp; Reference Platform
          </h1>
          <p className="text-slate-300 mt-4 max-w-lg leading-relaxed">
            Access structured module-wise notes, technical schematics, KaTeX mathematical derivations,
            2M/5M/10M exam banks, and interactive MCQ practice across all eight 5th-semester subjects.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-4 pt-8 border-t border-white/10">
          <div>
            <p className="text-2xl font-bold tabular-nums text-cyan-400">8 Subjects</p>
            <p className="text-xs text-slate-300 mt-1">
              5 Core Theory · 2 Electives · 1 Digital Comm Lab
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tabular-nums text-cyan-400">43 Units</p>
            <p className="text-xs text-slate-300 mt-1">
              35 Theory Modules &amp; 8 Practical Lab Experiments
            </p>
          </div>
        </div>
      </div>

      {/* Right Auth Card */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                mode === 'login'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Student Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                mode === 'signup'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Create Account
            </button>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {mode === 'login' ? 'Welcome back, Engineer' : 'Register for VTU ECE HUB'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {mode === 'login'
              ? 'Sign in to sync your completed modules and bookmarked topics.'
              : 'Create your student profile to track 5th semester progress.'}
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-2.5 text-xs font-medium text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Kulkarni"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    VTU USN (Optional)
                  </label>
                  <input
                    type="text"
                    value={usn}
                    onChange={(e) => setUsn(e.target.value)}
                    placeholder="e.g. 1RV22EC045"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono-code text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu.in"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {loading ? 'Authenticating...' : mode === 'login' ? 'Sign In to VTU ECE HUB' : 'Create Student Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <button
              type="button"
              onClick={handleStudentPreview}
              className="w-full py-2.5 px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              Continue as Student Guest (Browse All 8 Subjects)
            </button>

            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="w-full py-2 px-4 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Faculty / Administrator Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
