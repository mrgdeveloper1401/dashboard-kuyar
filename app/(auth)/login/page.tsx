// app/(auth)/login/page.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone, Lock, ArrowLeft } from "lucide-react";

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
import { normalizePhone } from "@/app/lib/phone";

export default function LoginPage() {
  const router = useRouter();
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
      // TODO: store tokens (localStorage / cookies / context)
      localStorage.setItem("access_token", res.access);
      localStorage.setItem("refresh", res.refresh);
      router.push("/dashboard");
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
    <Card className="shadow-lg border-ink-200/70">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">ورود به حساب</CardTitle>
        <CardDescription>
          برای ادامه، شماره موبایل و رمز عبورت رو وارد کن
        </CardDescription>
      </CardHeader>
      <CardContent>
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
              className="text-right"
            />
          </FormField>

          <FormField label="رمز عبور" error={errors.password} required>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!errors.password}
              icon={<Lock className="size-4" />}
              dir="ltr"
            />
          </FormField>

          <div className="flex items-center justify-between text-sm">
            <Link
              href="/forgot-password"
              className="text-brand-600 hover:text-brand-700 font-medium"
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

          <p className="text-center text-sm text-ink-500 pt-2">
            حساب نداری؟{" "}
            <Link
              href="/register"
              className="text-brand-600 hover:text-brand-700 font-semibold"
            >
              ثبت‌نام کن
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
