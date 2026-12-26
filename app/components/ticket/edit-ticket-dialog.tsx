// app/components/ticket/edit-ticket-dialog.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, X, Loader2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  SupportTicketOut,
  TICKET_CATEGORY_LABELS,
  TicketCategory,
} from "@/app/types/ticket.type";

const inputClass =
  "w-full rounded-md border border-ink-200 bg-surface px-3 py-2 text-sm text-ink-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 disabled:opacity-50";

export function EditTicketDialog({ ticket }: { ticket: SupportTicketOut }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subject, setSubject] = useState(ticket.subject);
  const [category, setCategory] = useState<TicketCategory>(ticket.category);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/v1/ticket/${ticket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: subject.trim(), category }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.detail || data?.message || "خطا در ویرایش");
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className="size-8 grid place-items-center rounded-md text-ink-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
        title="ویرایش تیکت"
      >
        <Pencil className="size-4" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => !loading && setOpen(false)}
        >
          <div
            className="bg-surface rounded-lg border border-ink-200 shadow-lg w-full max-w-md p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => !loading && setOpen(false)}
              className="absolute top-4 left-4 size-8 grid place-items-center rounded-md text-ink-400 hover:text-ink-700 hover:bg-ink-100"
            >
              <X className="size-4" />
            </button>

            <h3 className="font-bold text-ink-900 mb-4">ویرایش تیکت</h3>

            <form onSubmit={handleSave} className="space-y-4">
              {error && (
                <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              )}

              <label className="block">
                <span className="block text-xs font-medium text-ink-600 mb-1.5">
                  دسته‌بندی
                </span>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as TicketCategory)
                  }
                  className={inputClass}
                  disabled={loading}
                >
                  {(
                    Object.keys(TICKET_CATEGORY_LABELS) as TicketCategory[]
                  ).map((key) => (
                    <option key={key} value={key}>
                      {TICKET_CATEGORY_LABELS[key]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-ink-600 mb-1.5">
                  موضوع
                </span>
                <input
                  required
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                  disabled={loading}
                />
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                >
                  انصراف
                </Button>
                <Button
                  type="submit"
                  variant="accent"
                  size="sm"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Pencil className="size-4" />
                  )}
                  ذخیره
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
