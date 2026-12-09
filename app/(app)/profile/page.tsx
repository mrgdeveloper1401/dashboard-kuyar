// app/(app)/profile/page.tsx
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Save, Mail, User as UserIcon, ShieldCheck, Phone } from "lucide-react";

import { useAuth } from "@/app/lib/auth-context";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { FormField } from "@/app/components/ui/form-field";
import { Avatar } from "@/app/components/ui/avatar";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();

  const [username, setUsername] = React.useState(user?.username ?? "");
  const [email, setEmail] = React.useState(user?.email ?? "");
  const [saving, setSaving] = React.useState(false);
  const [savedAt, setSavedAt] = React.useState<Date | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    console.log(`user is ${user}`);

    if (user) {
      setUsername(user.username ?? "");
      setEmail(user.email ?? "");
    }
  }, [user]);

  const dirty =
    username !== (user?.username ?? "") || email !== (user?.email ?? "");

  const submit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError(null);

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("ایمیل معتبر نیست");
      return;
    }

    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));
    updateUser({ username, email });
    setSavedAt(new Date());
    setSaving(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">پروفایل من</h1>
        <p className="text-sm text-ink-500 mt-1">
          اطلاعات حساب کاربری خود را مشاهده و ویرایش کنید
        </p>
      </div>

      {/* هدر کاربر */}
      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-l from-zing-300 via-zing-400 to-brand-400" />
        <CardContent className="flex items-center gap-4 py-6">
          <Avatar name={user?.username} phone={user?.phone} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-bold text-lg text-ink-900 truncate">
                {user?.username || user?.phone}
              </h2>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  user?.role === "Manager"
                    ? "bg-accent-100 text-accent-800"
                    : "bg-zing-200 text-ink-900"
                }`}
              >
                {user?.role === "Manager" ? "مدیر ساختمان" : "ساکن"}
              </span>
            </div>
            <p className="text-sm text-ink-500 mt-0.5 flex items-center gap-1.5">
              <Phone className="size-3.5" />
              {user?.phone}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/auth/verify")}
            className="border-zing-400/50 hover:bg-zing-50"
          >
            <ShieldCheck className="size-4 text-zing-600" />
            احراز هویت
          </Button>
        </CardContent>
      </Card>

      {/* فرم ویرایش */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">اطلاعات حساب</CardTitle>
          <CardDescription>
            نام نمایشی و ایمیل خود را می‌توانید ویرایش کنید
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <FormField label="نام نمایشی">
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                icon={<UserIcon className="size-4" />}
                placeholder="نام نمایشی"
              />
            </FormField>

            <FormField label="ایمیل">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="size-4" />}
                placeholder="you@example.com"
                dir="ltr"
              />
            </FormField>

            <FormField
              label="شماره موبایل"
              hint="شماره موبایل قابل ویرایش نیست"
            >
              <Input
                type="tel"
                value={user?.phone ?? ""}
                disabled
                icon={<Phone className="size-4" />}
                dir="ltr"
              />
            </FormField>

            {error && (
              <div className="rounded-lg bg-danger/10 text-danger text-sm px-3 py-2">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs text-ink-400">
                {savedAt
                  ? `ذخیره شد • ${savedAt.toLocaleTimeString("fa-IR")}`
                  : "تغییرات ذخیره نشده"}
              </span>
              <Button
                type="submit"
                loading={saving}
                disabled={!dirty}
                className="bg-zing-300 text-ink-900 hover:bg-zing-400 shadow-zing font-bold"
              >
                <Save className="size-4" />
                ذخیره تغییرات
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
