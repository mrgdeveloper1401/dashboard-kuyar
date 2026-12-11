// app/lib/api.ts

import { baseUrl, safeJson } from "../utils/config";
import { tokenStorage } from "./storage";

export class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(status: number, message: string, data?: unknown) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = "ApiError";
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  token?: string;
  isRetry?: boolean;
}

export async function apiFetch<T>(
  path: string,
  { body, token, headers, ...rest }: RequestOptions = {},
): Promise<T> {
  const isFormData = body instanceof FormData;

  const finalToken = token || tokenStorage.getAccess();

  const res = await fetch(`${baseUrl}${path}`, {
    ...rest,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(finalToken ? { Authorization: `Bearer ${finalToken}` } : {}),
      ...headers,
    },
    body: body
      ? isFormData
        ? (body as FormData)
        : JSON.stringify(body)
      : undefined,
  });

  const text = await res.text();
  const data = text ? safeJson(text) : null;

  if (!res.ok) {
    // ─── مدیریت خطای 401 (توکن منقضی شده) ───
    if (res.status === 401) {
      const refreshToken = tokenStorage.getRefresh();

      if (refreshToken) {
        try {
          // درخواست به بک‌اند برای گرفتن توکن جدید
          const refreshRes = await fetch(`${baseUrl}/auth/token/refresh/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: safeJson(refreshToken),
          });

          if (refreshRes.ok) {
            const refreshData = await refreshRes.json();

            // (چون فقط access عوض شده، بقیه مقادیر را از استوریج فعلی می‌خوانیم)
            const currentUser = tokenStorage.getUser();
            tokenStorage.save({
              access: refreshData.access,
              refresh: refreshData.refresh || refreshToken, // اگر بک‌اند refresh جدید داد
              access_token_life_time: refreshData.access_token_life_time || "",
              refresh_token_life_time: "",
              user: currentUser!,
            });

            // درخواست اولیه را دوباره با توکن جدید ارسال کن
            return apiFetch<T>(path, {
              body,
              headers,
              ...rest,
              token: refreshData.access, // توکن جدید
              isRetry: true, // جلوگیری از حلقه
            });
          }
        } catch (err) {
          // اگر رفرش هم شکست خورد، ادامه بده تا به logout برسیم
        }
      }
    }
    const msg =
      (data && (data.detail || data.message)) ||
      `خطا در ارتباط با سرور (${res.status})`;
    throw new ApiError(res.status, msg, data);
  }

  return data as T;
}
