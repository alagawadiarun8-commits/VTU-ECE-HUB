import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AdminNotesManager } from '../components/AdminNotesManager';

export function AdminPage() {
  const { user, adminLogin, claimAdmin } = useAuth();
  const [adminClaimed, setAdminClaimed] = useState(true);
  const [envPasscodeConfigured, setEnvPasscodeConfigured] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/auth/admin-status')
      .then((res) => res.json())
      .then((data) => {
        setAdminClaimed(Boolean(data.adminClaimed));
        setEnvPasscodeConfigured(Boolean(data.envPasscodeConfigured));
      })
      .catch(() => {})
      .finally(() => setCheckingStatus(false));
  }, []);

  const isFirstRunSetup = !adminClaimed && !envPasscodeConfigured;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isFirstRunSetup) {
        await claimAdmin(name, email, password);
      } else {
        await adminLogin(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Admin authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Authorized Faculty Portal
          </p>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white mt-1">
            Admin Content Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage module notes, upload authorized PDFs and technical diagrams, and maintain exam banks across all 8 subjects.
          </p>
        </div>

        {user?.role === 'admin' ? (
          <AdminNotesManager />
        ) : (
          <div className="max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7">
            <div className="flex items-center gap-2 text-blue-700 dark:text-cyan-400 mb-2">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {checkingStatus
                  ? 'Checking Admin Status...'
                  : isFirstRunSetup
                  ? 'First-Run Admin Account Setup'
                  : 'Administrator Sign In'}
              </h2>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
              {isFirstRunSetup
                ? 'No administrator password has been claimed yet. Register the primary faculty administrator credentials below to lock and secure content management.'
                : 'Sign in with authorized administrator credentials to edit notes, upload PDFs, and manage diagrams.'}
            </p>

            {error && (
              <div className="mb-4 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isFirstRunSetup && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Administrator Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Prof. / Admin Name"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Admin Email
                </label>
                <input
                  type="email"
                  required={!envPasscodeConfigured}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@vtuecehub.edu"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {isFirstRunSetup ? 'Set Admin Password (min 8 chars)' : 'Admin Password / Passcode'}
                </label>
                <input
                  type="password"
                  required
                  minLength={isFirstRunSetup ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading || checkingStatus}
                className="w-full py-2.5 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
              >
                {loading
                  ? 'Verifying...'
                  : isFirstRunSetup
                  ? 'Claim Administrator Access'
                  : 'Sign In as Administrator'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
