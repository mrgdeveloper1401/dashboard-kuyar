// app/(auth)/register/page.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone, ArrowLeft, ShieldCheck, ArrowRight } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { FormField } from "@/app/components/ui/form-field";
import { OtpInput } from "@/app/components/ui/otp-input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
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

  // countdown
  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const sendOtp = async (e?: React.FormEvent) => {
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
      const res = await authApi.verifyRegisterOtp({
        phone: normalizePhone(phone),
        code: c,
      });
      localStorage.setItem("access_token", res.access);
      localStorage.setItem("refresh", res.refresh);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "خطای شبکه");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-lg border-ink-200/70">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">
          {step === "phone" ? "ثبت‌نام" : "تأیید شماره"}
        </CardTitle>
        <CardDescription>
          {step === "phone"
            ? "شماره موبایلت رو وارد کن تا کد تأیید برات ارسال بشه"
            : `کد ۶ رقمی به ${phone} ارسال شد`}
        </CardDescription>
      </CardHeader>
      <CardContent>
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
              className="mt-2"
            >
              دریافت کد تأیید
              <ArrowLeft className="size-4" />
            </Button>

            <p className="text-center text-sm text-ink-500 pt-2">
              قبلاً ثبت‌نام کردی؟{" "}
              <Link
                href="/login"
                className="text-brand-600 hover:text-brand-700 font-semibold"
              >
                وارد شو
              </Link>
            </p>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-center">
              <span className="size-14 rounded-full bg-brand-100 text-brand-600 grid place-items-center">
                <ShieldCheck className="size-7" />
              </span>
            </div>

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
            >
              تأیید و ادامه
            </Button>

            <div className="flex items-center justify-between text-sm">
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
                className="text-brand-600 hover:text-brand-700 font-medium disabled:text-ink-400 disabled:cursor-not-allowed"
              >
                {cooldown > 0 ? `ارسال مجدد (${cooldown}s)` : "ارسال مجدد کد"}
              </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
