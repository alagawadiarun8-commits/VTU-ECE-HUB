import React, { createContext, useCallback, useContext, useState } from 'react';
import type { AuthUser, UserProgressData } from '../types/curriculum';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isGuestPreview: boolean;
  progress: UserProgressData;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, usn: string, password: string) => Promise<void>;
  adminLogin: (email: string, password: string) => Promise<void>;
  claimAdmin: (name: string, email: string, password: string) => Promise<void>;
  enterGuestPreview: () => void;
  logout: () => void;
  toggleTopicCompleted: (subjectCode: string, moduleNumber: number, topicId: string) => void;
  toggleTopicBookmarked: (subjectCode: string, moduleNumber: number, topicId: string) => void;
  togglePageBookmarked: (subjectCode: string, moduleNumber: number, pageNumber: number) => void;
  isTopicCompleted: (subjectCode: string, moduleNumber: number, topicId: string) => boolean;
  isTopicBookmarked: (subjectCode: string, moduleNumber: number, topicId: string) => boolean;
  isPageBookmarked: (subjectCode: string, moduleNumber: number, pageNumber: number) => boolean;
}

const EMPTY_PROGRESS: UserProgressData = {
  completedTopics: {},
  bookmarkedTopics: {},
  bookmarkedPages: {},
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isGuestPreview, setIsGuestPreview] = useState<boolean>(false);
  const [progress, setProgress] = useState<UserProgressData>(EMPTY_PROGRESS);

  const loadUserProgress = useCallback(async (authToken: string) => {
    try {
      const res = await fetch('/api/progress', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const data = (await res.json()) as UserProgressData;
        setProgress({
          completedTopics: data.completedTopics || {},
          bookmarkedTopics: data.bookmarkedTopics || {},
          bookmarkedPages: data.bookmarkedPages || {},
        });
      }
    } catch {
      // Keep local progress on transient network error
    }
  }, []);

  const persistProgress = useCallback(
    async (next: UserProgressData) => {
      if (!token) return;
      try {
        await fetch('/api/progress', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(next),
        });
      } catch {
        // Non-blocking persistence error
      }
    },
    [token]
  );

  const login = async (email: string, password: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    setUser(data.user);
    setToken(data.token);
    setIsGuestPreview(false);
    await loadUserProgress(data.token);
  };

  const signup = async (name: string, email: string, usn: string, password: string) => {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, usn, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Signup failed');
    setUser(data.user);
    setToken(data.token);
    setIsGuestPreview(false);
    setProgress(EMPTY_PROGRESS);
  };

  const adminLogin = async (email: string, password: string) => {
    const res = await fetch('/api/auth/admin-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Admin login failed');
    setUser(data.user);
    setToken(data.token);
    setIsGuestPreview(false);
    await loadUserProgress(data.token);
  };

  const claimAdmin = async (name: string, email: string, password: string) => {
    const res = await fetch('/api/auth/claim-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Admin claim failed');
    setUser(data.user);
    setToken(data.token);
    setIsGuestPreview(false);
    setProgress(EMPTY_PROGRESS);
  };

  const enterGuestPreview = () => {
    setUser({
      id: 'guest',
      name: 'ECE 5th Sem Student',
      email: 'student@vtuecehub.edu',
      usn: '1VT22EC001',
      role: 'student',
    });
    setToken(null);
    setIsGuestPreview(true);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsGuestPreview(false);
    setProgress(EMPTY_PROGRESS);
  };

  const makeKey = (subjectCode: string, moduleNumber: number) =>
    `${subjectCode.toUpperCase()}:${moduleNumber}`;

  const toggleTopicCompleted = (subjectCode: string, moduleNumber: number, topicId: string) => {
    const key = makeKey(subjectCode, moduleNumber);
    setProgress((prev) => {
      const existing = prev.completedTopics[key] || [];
      const exists = existing.includes(topicId);
      const updated = exists
        ? existing.filter((id) => id !== topicId)
        : [...existing, topicId];
      const next: UserProgressData = {
        ...prev,
        completedTopics: { ...prev.completedTopics, [key]: updated },
      };
      void persistProgress(next);
      return next;
    });
  };

  const toggleTopicBookmarked = (subjectCode: string, moduleNumber: number, topicId: string) => {
    const key = makeKey(subjectCode, moduleNumber);
    setProgress((prev) => {
      const existing = prev.bookmarkedTopics[key] || [];
      const exists = existing.includes(topicId);
      const updated = exists
        ? existing.filter((id) => id !== topicId)
        : [...existing, topicId];
      const next: UserProgressData = {
        ...prev,
        bookmarkedTopics: { ...prev.bookmarkedTopics, [key]: updated },
      };
      void persistProgress(next);
      return next;
    });
  };

  const togglePageBookmarked = (subjectCode: string, moduleNumber: number, pageNumber: number) => {
    const key = makeKey(subjectCode, moduleNumber);
    setProgress((prev) => {
      const currentPages = prev.bookmarkedPages || {};
      const existing = currentPages[key] || [];
      const exists = existing.includes(pageNumber);
      const updated = exists
        ? existing.filter((p) => p !== pageNumber)
        : [...existing, pageNumber].sort((a, b) => a - b);
      const next: UserProgressData = {
        ...prev,
        bookmarkedPages: { ...currentPages, [key]: updated },
      };
      void persistProgress(next);
      return next;
    });
  };

  const isTopicCompleted = (subjectCode: string, moduleNumber: number, topicId: string) => {
    const key = makeKey(subjectCode, moduleNumber);
    return (progress.completedTopics[key] || []).includes(topicId);
  };

  const isTopicBookmarked = (subjectCode: string, moduleNumber: number, topicId: string) => {
    const key = makeKey(subjectCode, moduleNumber);
    return (progress.bookmarkedTopics[key] || []).includes(topicId);
  };

  const isPageBookmarked = (subjectCode: string, moduleNumber: number, pageNumber: number) => {
    const key = makeKey(subjectCode, moduleNumber);
    return ((progress.bookmarkedPages || {})[key] || []).includes(pageNumber);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isGuestPreview,
        progress,
        login,
        signup,
        adminLogin,
        claimAdmin,
        enterGuestPreview,
        logout,
        toggleTopicCompleted,
        toggleTopicBookmarked,
        togglePageBookmarked,
        isTopicCompleted,
        isTopicBookmarked,
        isPageBookmarked,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
