import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { TopNav } from './components/TopNav';
import { AuthPage } from './pages/AuthPage';
import { WelcomePage } from './pages/WelcomePage';
import { SubjectsPage } from './pages/SubjectsPage';
import { SubjectDetailPage } from './pages/SubjectDetailPage';
import { ModuleNotesPage } from './pages/ModuleNotesPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
            <TopNav />
            <div className="flex-1">
              <Routes>
                <Route path="/login" element={<AuthPage initialMode="login" />} />
                <Route path="/signup" element={<AuthPage initialMode="signup" />} />
                <Route path="/welcome" element={<WelcomePage />} />
                <Route path="/subjects" element={<SubjectsPage />} />
                <Route path="/subjects/:subjectCode" element={<SubjectDetailPage />} />
                <Route path="/subjects/:subjectCode/modules/:moduleNumber" element={<ModuleNotesPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/welcome" replace />} />
              </Routes>
            </div>
            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-6 no-print">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>VTU ECE HUB – 5th Semester (2022 Scheme) · Academic Study Platform</span>
                <span>
                  External Reference:{' '}
                  <a
                    href="https://vtugo.in/notes/ece/5th-sem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 dark:text-cyan-400 hover:underline font-medium"
                  >
                    vtugo.in/notes/ece/5th-sem
                  </a>
                </span>
              </div>
            </footer>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
