// app/(app)/dashboard/tickets/new/page.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TicketForm } from "@/app/components/ticket/ticket-form";

export const metadata = { title: "تیکت جدید | کوی یار" };

export default function NewTicketPage() {
  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/tickets"
        className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900"
      >
        <ArrowRight className="size-4" />
        بازگشت به لیست
      </Link>

      <div className="bg-surface rounded-lg border border-ink-200 shadow-sm p-6">
        <h1 className="text-lg font-extrabold text-ink-900 mb-5">
          ثبت تیکت جدید
        </h1>
        <TicketForm />
      </div>
    </div>
  );
}
