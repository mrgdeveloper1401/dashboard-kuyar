// app/(auth)/verify/page.tsx
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CreditCard, ShieldCheck, ShieldAlert, CheckCircle2 } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { FormField } from "@/app/components/ui/form-field";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { authApi } from "@/app/lib/auth";
import { ApiError } from "@/app/lib/api";
import { useAuth } from "@/app/lib/auth-context";

type Phase = "form" | "success" | "failed";

export default function VerifyPage() {
  const router = useRouter();
  const { access } = useAuth();
  const [nationCode, setNationCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [phase, setPhase] = React.useState<Phase>("form");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^\d{10}$/.test(nationCode)) {
      setError("کد ملی باید ۱۰ رقم باشد");
      return;
    }
    if (!access) {
      setError("ابتدا وارد حساب شوید");
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.userVerify({ nation_code: nationCode }, access);
      setPhase(
        res.is_verify_phone_and_nation_code ? "success" : "failed"
      );
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("خطای شبکه. لطفاً دوباره تلاش کنید.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (phase === "success") {
    return (
      <Card className="shadow-lg border-ink-200/70 text-center">
        <CardContent className="py-10 space-y-4">
          <div className="mx-auto size-16 rounded-full bg-success/10 text-success grid place-items-center">
            <CheckCircle2 className="size-9" />
          </div>
          <h2 className="text-2xl font-bold text-ink-900">احراز هویت موفق</h2>
          <p className="text-ink-500 text-sm">
            شماره موبایل و کد ملی شما با موفقیت تأیید شد.
          </p>
          <Button
            fullWidth
            size="lg"
            onClick={() => router.push("/dashboard")}
            className="mt-4"
          >
            رفتن به پنل کاربری
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (phase === "failed") {
    return (
      <Card className="shadow-lg border-ink-200/70 text-center">
        <CardContent className="py-10 space-y-4">
          <div className="mx-auto size-16 rounded-full bg-danger/10 text-danger grid place-items-center">
            <ShieldAlert className="size-9" />
          </div>
          <h2 className="text-2xl font-bold text-ink-900">
            تطبیق ناموفق
          </h2>
          <p className="text-ink-500 text-sm">
            کد ملی وارد شده با شماره موبایل شما تطبیق نداشت. لطفاً دوباره
            تلاش کنید یا با پشتیبانی تماس بگیرید.
          </p>
          <Button
            variant="outline"
            fullWidth
            size="lg"
            onClick={() => {
              setPhase("form");
              setNationCode("");
            }}
            className="mt-4"
          >
            تلاش مجدد
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-ink-200/70">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">احراز هویت</CardTitle>
        <CardDescription>
          کد ملیت رو وارد کن تا با شماره موبایلت در سامانه شاهکار تطبیق داده بشه
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <FormField label="کد ملی" required>
            <Input
              type="text"
              inputMode="numeric"
              placeholder="۱۰ رقم"
              value={nationCode}
              onChange={(e) =>
                setNationCode(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              icon={<CreditCard className="size-4" />}
              dir="ltr"
              error={!!error}
            />
          </FormField>

          <div className="rounded-lg bg-brand-50 border border-brand-100 text-ink-600 text-xs p-3 flex items-start gap-2">
            <ShieldCheck className="size-4 text-brand-600 shrink-0 mt-0.5" />
            <span>
              اطلاعات شما به صورت امن در سامانه شاهکار بررسی می‌شه و هیچ داده‌ای
              ذخیره نمی‌شه.
            </span>
          </div>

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
            تأیید هویت
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}