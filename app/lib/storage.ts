// app/lib/storage.ts
import type { TokenResponse, UserResponse } from "@/app/types/auth";
import { safeJson } from "../utils/config";

const ACCESS_KEY = "access";
const REFRESH_KEY = "refresh";
const USER_KEY = "user";

const isBrowser = () => typeof window !== "undefined";

export interface StoredAuth {
  access: string;
  refresh: string;
  user: UserResponse;
}

export const tokenStorage = {
  save(tokens: TokenResponse) {
    if (!isBrowser()) return;
    localStorage.setItem(ACCESS_KEY, tokens.access);
    localStorage.setItem(REFRESH_KEY, tokens.refresh);
    localStorage.setItem(USER_KEY, JSON.stringify(tokens.user));
  },

  getAccess(): string | null {
    if (!isBrowser()) return null;
    return localStorage.getItem(ACCESS_KEY);
  },

  getRefresh(): string | null {
    if (!isBrowser()) return null;
    return localStorage.getItem(REFRESH_KEY);
  },

  getUser(): UserResponse | null {
    if (!isBrowser()) return null;
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return safeJson(raw) as UserResponse;
    } catch {
      return null;
    }
  },

  load(): StoredAuth | null {
    const access = this.getAccess();
    const refresh = this.getRefresh();
    const user = this.getUser();
    if (!access || !refresh || !user) return null;
    return { access, refresh, user };
  },

  clear() {
    if (!isBrowser()) return;
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_KEY);
  },
};