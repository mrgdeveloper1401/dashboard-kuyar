// app/(auth)/register/register-flow.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  ArrowLeft,
  ArrowRight,
  Smartphone,
  User,
  Mail,
} from "lucide-react";

import { AuthShell } from "@/app/components/auth/auth-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { PasswordInput } from "@/app/components/ui/password-input";
import { FormField } from "@/app/components/ui/form-field";
import { OtpInput } from "@/app/components/ui/otp-input";
import { authApi } from "@/app/lib/auth";
import { ApiError } from "@/app/lib/api";
import { normalizePhone } from "@/app/lib/phone";
import { useAuth } from "@/app/lib/auth-context";

type Step = "register" | "otp";

export function RegisterFlow() {
  const router = useRouter();
  const { loginWithTokens } = useAuth();

  const [step, setStep] = React.useState<Step>("register");

  // فیلدهای فرم
  const [phone, setPhone] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [code, setCode] = React.useState("");

  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  // ─── مرحله ۱: ارسال اطلاعات ثبت‌نام ───
  const createUser = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // اعتبارسنجی
    if (!/^09\d{9}$/.test(phone)) {
      setError("شماره موبایل معتبر نیست (باید با 09 شروع شود و 11 رقم باشد)");
      return;
    }
    if (!email.includes("@")) {
      setError("ایمیل معتبر نیست");
      return;
    }
    if (password.length < 6) {
      setError("رمز عبور باید حداقل ۶ کاراکتر باشد");
      return;
    }
    if (password !== confirmPassword) {
      setError("تکرار رمز عبور مطابقت ندارد");
      return;
    }

    setLoading(true);
    try {
      // ارسال دقیقاً طبق داکیومنت API تو
      const res = await authApi.register({
        phone: normalizePhone(phone),
        username: username.trim(),
        email: email.trim(),
        password: password,
        confirm_password: confirmPassword,
      });
      loginWithTokens(res);

      // اگر API ثبت‌نام مستقیماً توکن داد، می‌توانی مستقیم به داشبورد بروی:
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "خطای شبکه");
    } finally {
      setLoading(false);
    }
  };

  // ─── مرحله ۲: تأیید OTP (در صورتی که بک‌اند نیاز داشته باشد) ───
  const verifyOtp = async (fullCode?: string) => {
    const c = fullCode ?? code;
    if (c.length !== 6) {
      setError("کد ۶ رقمی را کامل وارد کن");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      // اگر متد OTP در بک‌اند تو نام دیگری دارد، اینجا تغییرش بده
      await authApi.verifyOtp({
        phone: normalizePhone(phone),
        code: c,
      });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "خطای شبکه");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title={step === "register" ? "ثبت‌نام در کوی یار" : "تأیید شماره موبایل"}
      description={
        step === "register"
          ? "برای ساخت حساب، اطلاعات زیر را تکمیل کن"
          : `کد ۶ رقمی به ${phone} ارسال شد`
      }
      badge={
        step === "otp" ? (
          <span className="size-16 rounded-full bg-zing-200 text-brand-800 grid place-items-center ring-1 ring-zing-400/50">
            <Smartphone className="size-8" />
          </span>
        ) : undefined
      }
      footer={
        step === "register" ? (
          <>
            قبلاً ثبت‌نام کردی؟{" "}
            <Link
              href="/login"
              className="text-brand-600 hover:text-zing-600 font-semibold"
            >
              وارد شو
            </Link>
          </>
        ) : undefined
      }
    >
      {step === "register" ? (
        <form onSubmit={createUser} className="space-y-4">
          <FormField label="شماره موبایل" required>
            <Input
              type="tel"
              inputMode="numeric"
              placeholder="09xxxxxxxxx"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
              }
              icon={<Phone className="size-4" />}
              dir="ltr"
              error={!!error}
            />
          </FormField>

          <FormField label="نام کاربری" required>
            <Input
              placeholder="نام کاربری شما"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={<User className="size-4" />}
              error={!!error}
            />
          </FormField>

          <FormField label="ایمیل" required>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="size-4" />}
              dir="ltr"
              error={!!error}
            />
          </FormField>

          <FormField label="رمز عبور" required>
            <PasswordInput
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!error}
            />
          </FormField>

          <FormField label="تکرار رمز عبور" required>
            <PasswordInput
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={!!error}
            />
          </FormField>

          {error && (
            <div className="rounded-lg bg-danger/10 text-danger text-sm px-3 py-2">
              {error}
            </div>
          )}

          <Button
            type="submit"
            fullWidth
            size="lg"
            loading={loading}
            className="mt-2 bg-zing-300 text-ink-900 hover:bg-zing-400 shadow-zing font-bold"
          >
            ثبت‌نام
            <ArrowLeft className="size-4" />
          </Button>
        </form>
      ) : (
        <div className="space-y-5">
          <OtpInput
            value={code}
            onChange={setCode}
            onComplete={verifyOtp}
            error={!!error}
            disabled={loading}
          />

          {error && (
            <div className="rounded-lg bg-danger/10 text-danger text-sm px-3 py-2 text-center">
              {error}
            </div>
          )}

          <Button
            onClick={() => verifyOtp()}
            fullWidth
            size="lg"
            loading={loading}
            className="bg-zing-300 text-ink-900 hover:bg-zing-400 shadow-zing font-bold"
          >
            تأیید و ادامه
          </Button>

          <div className="flex items-center justify-between text-sm pt-1">
            <button
              type="button"
              onClick={() => setStep("register")}
              className="text-ink-500 hover:text-ink-700 inline-flex items-center gap-1"
            >
              <ArrowRight className="size-4" />
              بازگشت
            </button>
            {/* منطق ارسال مجدد OTP در صورت نیاز اینجا اضافه شود */}
          </div>
        </div>
      )}
    </AuthShell>
  );
}
