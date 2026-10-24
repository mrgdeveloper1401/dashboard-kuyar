// app/(auth)/login/page.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Phone, ArrowLeft } from "lucide-react";

import { AuthShell } from "@/app/components/auth/auth-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { PasswordInput } from "@/app/components/ui/password-input";
import { FormField } from "@/app/components/ui/form-field";
import { Spinner } from "@/app/components/ui/spinner";
import { authApi } from "@/app/lib/auth";
import { ApiError } from "@/app/lib/api";
import { normalizePhone } from "@/app/lib/phone";
// import { useAuth } from "@/app/lib/auth-context";

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen grid place-items-center"><Spinner className="size-10" /></div>}>
      <LoginForm />
    </React.Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";
  // const { loginWithTokens } = useAuth();

  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    phone?: string;
    password?: string;
    general?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);

  const submit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setErrors({});

    const errs: typeof errors = {};
    if (!/^09\d{9}$/.test(phone))
      errs.phone = "شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد";
    if (password.length < 6) errs.password = "رمز عبور حداقل ۶ کاراکتر است";
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.login({
        phone: normalizePhone(phone),
        password,
      });
      // loginWithTokens(res);
      router.push(next);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrors({ general: err.message });
      } else {
        setErrors({ general: "خطای شبکه. لطفاً دوباره تلاش کنید." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="ورود به حساب"
      description="برای ادامه، شماره موبایل و رمز عبورت رو وارد کن"
      footer={
        <>
          حساب نداری؟{" "}
          <Link
            href="/register"
            className="text-brand-600 hover:text-brand-700 font-semibold"
          >
            ثبت‌نام کن
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <FormField label="شماره موبایل" error={errors.phone} required>
          <Input
            type="tel"
            inputMode="numeric"
            placeholder="09xxxxxxxxx"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
            }
            error={!!errors.phone}
            icon={<Phone className="size-4" />}
            dir="ltr"
          />
        </FormField>

        <FormField label="رمز عبور" error={errors.password} required>
          <PasswordInput
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
          />
        </FormField>

        <div className="flex items-center justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-brand-600 hover:text-brand-700 font-medium"
          >
            رمز عبور را فراموش کرده‌اید؟
          </Link>
        </div>

        {errors.general && (
          <div className="rounded-lg bg-danger/10 text-danger text-sm px-3 py-2">
            {errors.general}
          </div>
        )}

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={loading}
          className="mt-2"
        >
          ورود
          <ArrowLeft className="size-4" />
        </Button>
      </form>
    </AuthShell>
  );
}