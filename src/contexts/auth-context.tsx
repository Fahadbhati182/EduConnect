"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth-service";
import { ROLE_DEFAULT_ROUTES } from "@/lib/constants";
import type { AuthUser, UserRole } from "@/types";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
  login: (identifier: string, password: string) => AuthUser;
  quickLogin: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedChildId, setSelectedChildId] = React.useState("STU-001");
  const router = useRouter();

  React.useEffect(() => {
    const existing = authService.getSession();
    setUser(existing);
    if (existing?.role === "student" && existing.linkedEntityId) {
      setSelectedChildId(existing.linkedEntityId);
    }
    setLoading(false);
  }, []);

  const login = React.useCallback((identifier: string, password: string) => {
    const loggedIn = authService.login(identifier, password);
    setUser(loggedIn);
    if (loggedIn.role === "parent") {
      setSelectedChildId("STU-001");
    } else if (loggedIn.role === "student" && loggedIn.linkedEntityId) {
      setSelectedChildId(loggedIn.linkedEntityId);
    }
    return loggedIn;
  }, []);

  const quickLogin = React.useCallback(
    (role: UserRole) => {
      const email = `${role}@demo.com`;
      const password = `${role}123`;
      const loggedIn = login(email, password);
      router.push(ROLE_DEFAULT_ROUTES[loggedIn.role]);
    },
    [login, router]
  );

  const logout = React.useCallback(() => {
    authService.logout();
    setUser(null);
    router.push("/login");
  }, [router]);

  const value = React.useMemo(
    () => ({
      user,
      loading,
      selectedChildId,
      setSelectedChildId,
      login,
      quickLogin,
      logout,
    }),
    [user, loading, selectedChildId, login, quickLogin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
