// app/components/ticket/delete-ticket-button.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, AlertTriangle, X, Loader2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function DeleteTicketButton({
  id,
  subject,
}: {
  id: number;
  subject: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/v1/ticket/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        const data = await res.json().catch(() => ({}));
        setError(data?.detail || data?.message || "خطا در حذف");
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
        className="size-8 grid place-items-center rounded-md text-ink-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        title="حذف تیکت"
      >
        <Trash2 className="size-4" />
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

            <div className="flex items-start gap-4">
              <div className="size-11 rounded-full bg-red-50 text-red-600 grid place-items-center shrink-0">
                <AlertTriangle className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-ink-900">حذف تیکت؟</h3>
                <p className="text-sm text-ink-500 mt-1.5 leading-relaxed">
                  تیکت «{subject}» غیرفعال می‌شود. این عملیات قابل بازگشت نیست.
                </p>
              </div>
            </div>

            {error && (
              <div className="mt-4 rounded-md bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 mt-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setOpen(false)}
                disabled={loading}
              >
                انصراف
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                disabled={loading}
                className="!bg-red-600 !text-white hover:!bg-red-700 font-bold"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Trash2 className="size-4" />
                )}
                {loading ? "در حال حذف..." : "بله، حذف کن"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
