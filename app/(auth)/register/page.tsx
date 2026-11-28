// app/(auth)/register/page.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone, ArrowLeft, ArrowRight, ShieldCheck, Smartphone } from "lucide-react";

import { AuthShell } from "@/app/components/auth/auth-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { FormField } from "@/app/components/ui/form-field";
import { OtpInput } from "@/app/components/ui/otp-input";
import { authApi } from "@/app/lib/auth";
import { ApiError } from "@/app/lib/api";
import { normalizePhone } from "@/app/lib/phone";

type Step = "phone" | "otp";

export default function RegisterPage() {
  const router = useRouter();

  const [step, setStep] = React.useState<Step>("phone");
  const [phone, setPhone] = React.useState("");
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const sendOtp = async (e?: React.SubmitEvent) => {
    e?.preventDefault();
    setError(null);
    if (!/^09\d{9}$/.test(phone)) {
      setError("شماره موبایل معتبر نیست");
      return;
    }
    setLoading(true);
    try {
      const res = await authApi.registerOtpPhone(normalizePhone(phone));
      setStep("otp");
      setCooldown(res.otp_time);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "خطای شبکه");
    } finally {
      setLoading(false);
    }
  };

  const verify = async (fullCode?: string) => {
    const c = fullCode ?? code;
    if (c.length !== 6) {
      setError("کد ۶ رقمی را کامل وارد کن");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await authApi.verifyRegisterOtp({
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
      title={step === "phone" ? "ثبت‌نام در کوی یار" : "تأیید شماره موبایل"}
      description={
        step === "phone"
          ? "شماره موبایلت رو وارد کن تا کد تأیید برات ارسال بشه"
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
        step === "phone" ? (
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
      {step === "phone" ? (
        <form onSubmit={sendOtp} className="space-y-4">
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
            دریافت کد تأیید
            <ArrowLeft className="size-4" />
          </Button>
        </form>
      ) : (
        <div className="space-y-5">
          <OtpInput
            value={code}
            onChange={setCode}
            onComplete={verify}
            error={!!error}
            disabled={loading}
          />

          {error && (
            <div className="rounded-lg bg-danger/10 text-danger text-sm px-3 py-2 text-center">
              {error}
            </div>
          )}

          <Button
            onClick={() => verify()}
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
              onClick={() => {
                setStep("phone");
                setCode("");
                setError(null);
              }}
              className="text-ink-500 hover:text-ink-700 inline-flex items-center gap-1"
            >
              <ArrowRight className="size-4" />
              تغییر شماره
            </button>

            <button
              type="button"
              disabled={cooldown > 0 || loading}
              onClick={() => sendOtp()}
              className="text-brand-600 hover:text-zing-600 font-medium disabled:text-ink-400 disabled:cursor-not-allowed"
            >
              {cooldown > 0 ? `ارسال مجدد (${cooldown}s)` : "ارسال مجدد کد"}
            </button>
          </div>

          <div className="rounded-lg bg-zing-50 border border-zing-300/50 text-ink-700 text-xs p-3 flex items-start gap-2">
            <ShieldCheck className="size-4 text-brand-700 shrink-0 mt-0.5" />
            <span>
              کد تأیید برای امنیت حساب شما ارسال شده. هرگز کد را با کسی به
              اشتراک نگذارید.
            </span>
          </div>
        </div>
      )}
    </AuthShell>
  );
}