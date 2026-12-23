import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'mahasiswa' | 'dosen' | 'staf' | 'asisten';

export interface AuthUser {
  role: UserRole;
  name: string;
  identifier: string; // NPM / NIDN / ID Staf / ID Asisten
  unit?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  canManageStatus: boolean;
}

const AUTH_STORAGE_KEY = 'f4112_portal_auth_user_v1';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // abaikan error penyimpanan
    }
  }, [user]);

  const login = (nextUser: AuthUser) => setUser(nextUser);
  const logout = () => setUser(null);
  const canManageStatus = user?.role === 'staf' || user?.role === 'asisten';

  return (
    <AuthContext.Provider value={{ user, login, logout, canManageStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}
