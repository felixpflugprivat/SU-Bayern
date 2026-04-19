"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Role = "admin" | "member" | "guest";

export interface User {
  email: string;
  name: string;
  role: Role;
  bezirk?: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  registerMember: (data: Omit<User, "role">) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "su-bayern.user";
const MEMBERS_KEY = "su-bayern.members";

const ADMIN_EMAIL = "buero@su-bayern.de";
const ADMIN_PASSWORD = "admin123";

function readUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function readMembers(): Record<string, { user: User; password: string }> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MEMBERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    setUser(readUser());
    setLoading(false);
  }, []);

  const persist = useCallback((u: User | null) => {
    if (typeof window === "undefined") return;
    if (u) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const e = email.trim().toLowerCase();
      if (e === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const u: User = {
          email: ADMIN_EMAIL,
          name: "Landesgeschäftsstelle",
          role: "admin",
        };
        setUser(u);
        persist(u);
        return { ok: true };
      }
      const members = readMembers();
      const found = members[e];
      if (found && found.password === password) {
        setUser(found.user);
        persist(found.user);
        return { ok: true };
      }
      return { ok: false, error: "Ungültige E-Mail oder Passwort." };
    },
    [persist]
  );

  const logout = useCallback(() => {
    setUser(null);
    persist(null);
  }, [persist]);

  const registerMember = useCallback(
    (data: Omit<User, "role">) => {
      const u: User = { ...data, role: "member" };
      const members = readMembers();
      members[u.email.toLowerCase()] = { user: u, password: "demo" };
      window.localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
      setUser(u);
      persist(u);
    },
    [persist]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      loginModalOpen,
      setLoginModalOpen,
      login,
      logout,
      registerMember,
    }),
    [user, loading, loginModalOpen, login, logout, registerMember]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
