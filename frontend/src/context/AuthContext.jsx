import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_USERS } from '../data/mockData';
import { loadPersistedState, savePersistedState } from '../services/mockService';
import { USE_MOCK_API, authApi } from '../services/apiService';

const AuthContext = createContext(null);

const STORAGE_AUTH_USER = 'devprep_auth_user';
const STORAGE_USERS_LIST = 'devprep_users';

function buildInitials(fullName) {
  return (fullName || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'DP';
}

function decodeGoogleJwtClaims(idToken) {
  const parts = String(idToken || '').split('.');
  if (parts.length < 2) {
    throw new Error('Invalid Google ID token.');
  }
  const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  const json = decodeURIComponent(
    atob(padded)
      .split('')
      .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
      .join('')
  );
  return JSON.parse(json);
}

function normalizeBackendUser(rawUser) {
  return {
    ...rawUser,
    avatarInitials: buildInitials(rawUser?.fullName),
    authProvider: rawUser?.authProvider || 'LOCAL',
    lastLoginAt: rawUser?.lastLoginAt || null,
    createdAt: rawUser?.createdAt || null,
    joinedAt: rawUser?.createdAt ? String(rawUser.createdAt).slice(0, 10) : new Date().toISOString().slice(0, 10)
  };
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadPersistedState(STORAGE_USERS_LIST, INITIAL_USERS));
  const [user, setUser] = useState(() => loadPersistedState(STORAGE_AUTH_USER, null));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    savePersistedState(STORAGE_USERS_LIST, users);
  }, [users]);

  useEffect(() => {
    if (USE_MOCK_API) return;
    const saved = loadPersistedState(STORAGE_AUTH_USER, null);
    if (saved?.isGuest) return;
    const token = localStorage.getItem('devprep_token');
    if (!token) return;
    authApi
      .me()
      .then((profile) => setUser(normalizeBackendUser(profile)))
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (user) {
      savePersistedState(STORAGE_AUTH_USER, user);
    } else {
      localStorage.removeItem(STORAGE_AUTH_USER);
      localStorage.removeItem('devprep_token');
    }
  }, [user]);

  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      if (!USE_MOCK_API) {
        const res = await authApi.login({ email, password });
        localStorage.setItem('devprep_token', res.accessToken);
        const mapped = normalizeBackendUser(res.user);
        setUser(mapped);
        return mapped;
      }

      await new Promise((r) => setTimeout(r, 320));
      const normalizedEmail = email.trim().toLowerCase();
      const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);

      if (!matched || !password || password.length < 6) {
        throw new Error('Invalid email or password.');
      }

      if (matched.role === 'ADMIN') {
        throw new Error('Admin access is disabled in public mode. Please sign in with a student account.');
      }

      if (matched.status !== 'ACTIVE') {
        throw new Error('Your account is currently suspended. Contact an administrator.');
      }

      localStorage.setItem('devprep_token', `mock-jwt-${matched.role.toLowerCase()}-${matched.id}`);
      setUser(matched);
      return matched;
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ fullName, email, password, targetRole, experienceLevel }) => {
    setLoading(true);
    try {
      if (!USE_MOCK_API) {
        const res = await authApi.register({
          fullName,
          email,
          password,
          targetRole,
          experienceLevel
        });
        localStorage.setItem('devprep_token', res.accessToken);
        const mapped = normalizeBackendUser(res.user);
        setUser(mapped);
        return mapped;
      }

      await new Promise((r) => setTimeout(r, 380));
      const normalizedEmail = email.trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
      if (exists) {
        throw new Error('An account with this email already exists.');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      const newUser = {
        id: Date.now(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        role: 'STUDENT',
        status: 'ACTIVE',
        targetRole: targetRole || 'Java Full Stack Developer',
        experienceLevel: experienceLevel || 'Fresher',
        bio: 'Excited to master Java Full Stack development on DevPrep.',
        streakDays: 1,
        joinedAt: new Date().toISOString().slice(0, 10),
        avatarInitials: buildInitials(fullName)
      };

      setUsers((prev) => [newUser, ...prev]);
      localStorage.setItem('devprep_token', `mock-jwt-student-${newUser.id}`);
      setUser(newUser);
      return newUser;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = useCallback(
    async (idToken) => {
      setLoading(true);
      try {
        if (!USE_MOCK_API) {
          const res = await authApi.googleLogin({ idToken });
          localStorage.setItem('devprep_token', res.accessToken);
          const mapped = normalizeBackendUser(res.user);
          setUser(mapped);
          return mapped;
        }

        const claims = decodeGoogleJwtClaims(idToken);
        const normalizedEmail = String(claims?.email || '').trim().toLowerCase();
        if (!normalizedEmail || !claims?.email_verified) {
          throw new Error('Verified Google email account is required.');
        }

        const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
        if (existing) {
          if (existing.role === 'ADMIN') {
            throw new Error('Admin access is disabled in public mode. Please sign in with a student account.');
          }
          if (existing.status !== 'ACTIVE') {
            throw new Error('Your account is currently suspended. Contact an administrator.');
          }
          localStorage.setItem('devprep_token', `mock-jwt-student-${existing.id}`);
          setUser(existing);
          return existing;
        }

        const fullName = String(claims?.name || normalizedEmail.split('@')[0]).trim();
        const newUser = {
          id: Date.now(),
          fullName,
          email: normalizedEmail,
          role: 'STUDENT',
          status: 'ACTIVE',
          targetRole: 'Java Full Stack Developer',
          experienceLevel: 'Fresher',
          bio: 'Signed in with Google on DevPrep.',
          authProvider: 'GOOGLE',
          streakDays: 1,
          joinedAt: new Date().toISOString().slice(0, 10),
          avatarInitials: buildInitials(fullName)
        };

        setUsers((prev) => [newUser, ...prev]);
        localStorage.setItem('devprep_token', `mock-jwt-student-${newUser.id}`);
        setUser(newUser);
        return newUser;
      } finally {
        setLoading(false);
      }
    },
    [users]
  );

  const loginAsGuest = useCallback(() => {
    const guestUser = {
      id: 999,
      fullName: 'Guest Learner',
      email: 'guest@devprep.local',
      role: 'STUDENT',
      status: 'ACTIVE',
      isGuest: true,
      targetRole: 'Java Full Stack Developer',
      experienceLevel: 'Guest Mode',
      bio: 'Exploring DevPrep anonymously in Guest Mode.',
      authProvider: 'GUEST',
      streakDays: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      avatarInitials: 'GL'
    };
    localStorage.setItem('devprep_token', 'mock-jwt-guest-999');
    setUser(guestUser);
    return guestUser;
  }, []);

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === user.id ? updatedUser : u)));
  };

  const adminUpdateUser = (userId, updates) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
    if (user && user.id === userId) {
      setUser((prev) => ({ ...prev, ...updates }));
    }
  };

  const adminCreateUser = (payload) => {
    const initials = payload.fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');

    const created = {
      id: Date.now(),
      ...payload,
      streakDays: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      avatarInitials: initials || 'U'
    };
    setUsers((prev) => [created, ...prev]);
    return created;
  };

  const adminDeleteUser = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'ADMIN',
        isStudent: user?.role === 'STUDENT',
        isGuest: Boolean(user?.isGuest),
        login,
        register,
        loginWithGoogle,
        loginAsGuest,
        logout,
        updateProfile,
        adminUpdateUser,
        adminCreateUser,
        adminDeleteUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
