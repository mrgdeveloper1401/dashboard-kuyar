// app/components/ticket/ticket-form.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import {
  SupportTicketCreateIn,
  TICKET_CATEGORY_LABELS,
  TicketCategory,
} from "@/app/types/ticket.type";

const inputClass =
  "w-full rounded-md border border-ink-200 bg-surface px-3 py-2 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 disabled:opacity-50";

export function TicketForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    category: "" as TicketCategory | "",
    subject: "",
  });

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.category) {
      setError("لطفاً دسته‌بندی را انتخاب کنید");
      return;
    }

    setLoading(true);
    try {
      const payload: SupportTicketCreateIn = {
        category: form.category as TicketCategory,
        subject: form.subject.trim(),
      };

      const res = await fetch("/api/v1/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data?.detail || data?.message || data?.error || "خطا در ثبت تیکت",
        );
        return;
      }

      // بعد از ایجاد، به صفحه‌ی جزئیات تیکت برو
      if (data?.id) {
        router.push(`/dashboard/tickets/${data.id}`);
      } else {
        router.push("/dashboard/tickets");
      }
      router.refresh();
    } catch {
      setError("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <label className="block">
          <span className="block text-xs font-medium text-ink-600 mb-1.5">
            دسته‌بندی *
          </span>
          <select
            required
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className={inputClass}
          >
            <option value="">— انتخاب دسته‌بندی —</option>
            {(Object.keys(TICKET_CATEGORY_LABELS) as TicketCategory[]).map(
              (key) => (
                <option key={key} value={key}>
                  {TICKET_CATEGORY_LABELS[key]}
                </option>
              ),
            )}
          </select>
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-ink-600 mb-1.5">
            موضوع *
          </span>
          <input
            required
            maxLength={160}
            value={form.subject}
            onChange={(e) => set("subject", e.target.value)}
            className={inputClass}
            placeholder="مثلاً مشکل در جایگاه پارک"
          />
        </label>
      </div>

      <div className="flex items-center gap-3 justify-end">
        <Button
          type="button"
          variant="ghost"
          size="md"
          onClick={() => router.back()}
          disabled={loading}
        >
          انصراف
        </Button>
        <Button type="submit" variant="accent" size="md" disabled={loading}>
          {loading ? "در حال ثبت..." : "ثبت تیکت"}
        </Button>
      </div>
    </form>
  );
}
