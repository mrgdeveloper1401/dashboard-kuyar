// app/lib/auth-context.tsx
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import type { TokenResponse, UserResponse } from "@/app/types/auth";
import { authApi } from "./auth";
import { tokenStorage } from "./storage";

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */

interface AuthState {
  user: UserResponse | null;
  access: string | null;
  refresh: string | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  /** آیا کاربر لاگین کرده */
  isAuthenticated: boolean;
  /** ذخیره توکن‌ها + کاربر بعد از لاگین/ثبت‌نام/فراموشی رمز */
  loginWithTokens: (tokens: TokenResponse) => void;
  /** خروج از حساب + ریدایرکت به /auth/login */
  logout: () => void;
  /** رفرش اطلاعات کاربر از سرور با /me */
  refreshUser: () => Promise<void>;
  /** به‌روزرسانی دستی فیلدهای کاربر (مثلاً بعد از verify) */
  updateUser: (partial: Partial<UserResponse>) => void;
}

/* ─────────────────────────────────────────────
   Context
───────────────────────────────────────────── */

const AuthContext = React.createContext<AuthContextValue | null>(null);

/* ─────────────────────────────────────────────
   Provider
───────────────────────────────────────────── */

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const [state, setState] = React.useState<AuthState>({
    user: null,
    access: null,
    refresh: null,
    loading: true,
  });

  /* ─── hydrate از localStorage در mount ─── */
  React.useEffect(() => {
    const stored = tokenStorage.load();
    if (stored) {
      setState({
        user: stored.user,
        access: stored.access,
        refresh: stored.refresh,
        loading: false,
      });
    } else {
      setState({ user: null, access: null, loading: false, refresh: null });
    }
  }, []);

  /* ─── بعد از لاگین/ثبت‌نام ─── */
  const loginWithTokens = React.useCallback((tokens: TokenResponse) => {
    tokenStorage.save(tokens);
    setState({
      user: tokens.user,
      access: tokens.access,
      refresh: tokens.refresh,
      loading: false,
    });
  }, []);

  /* ─── خروج ─── */
  const logout = React.useCallback(() => {
    tokenStorage.clear();
    setState({ user: null, access: null, loading: false, refresh: null });
    router.push("/login");
  }, [router]);

  /* ─── رفرش از /me ─── */
  const refreshUser = React.useCallback(async () => {
    const access = tokenStorage.getAccess();
    if (!access) return;

    try {
      const me = await authApi.me(access);

      // UserOut → UserResponse
      const mapped: UserResponse = {
        phone: me.phone,
        username: me.username,
        email: me.email ?? "",
        role: me.role as UserResponse["role"],
        is_staff: me.is_staff,
      };

      // دوباره توی storage ذخیره کن
      const stored = tokenStorage.load();
      if (stored) {
        tokenStorage.save({
          access: stored.access,
          refresh: stored.refresh,
          user: mapped,
          access_token_life_time: "",
          refresh_token_life_time: "",
        });
      }

      setState((s) => ({ ...s, user: mapped, access }));
    } catch {
      // توکن نامعتبر → خروج اجباری
      tokenStorage.clear();
      setState({ user: null, access: null, loading: false, refresh: null });
    }
  }, []);

  /* ─── آپدیت دستی کاربر ─── */
  const updateUser = React.useCallback((partial: Partial<UserResponse>) => {
    setState((s) => {
      if (!s.user) return s;

      const nextUser: UserResponse = { ...s.user, ...partial };

      // همزمان توی storage هم ذخیره کن
      const stored = tokenStorage.load();
      if (stored) {
        tokenStorage.save({
          access: stored.access,
          refresh: stored.refresh,
          user: nextUser,
          access_token_life_time: "",
          refresh_token_life_time: "",
        });
      }

      return { ...s, user: nextUser };
    });
  }, []);

  /* ─── مقدار context ─── */
  const value: AuthContextValue = {
    ...state,
    isAuthenticated: !!state.access && !!state.user,
    loginWithTokens,
    logout,
    refreshUser,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/* ─────────────────────────────────────────────
   Hook
───────────────────────────────────────────── */

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within <AuthProvider>");
  }
  return ctx;
}
