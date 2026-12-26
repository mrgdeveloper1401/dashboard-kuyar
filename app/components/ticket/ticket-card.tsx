// app/components/ticket/ticket-card.tsx
import Link from "next/link";
import { Ticket, ChevronLeft } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";
import {
  SupportTicketOut,
  TICKET_CATEGORY_LABELS,
  TICKET_STATUS_LABELS,
  TICKET_STATUS_TONE,
} from "@/app/types/ticket.type";
import { EditTicketDialog } from "./edit-ticket-dialog";
import { DeleteTicketButton } from "./delete-ticket-button";

export function TicketCard({ ticket }: { ticket: SupportTicketOut }) {
  return (
    <div className="group relative bg-surface rounded-lg border border-ink-200 p-4 hover:border-brand-400 hover:shadow-md transition-all">
      <Link href={`/dashboard/tickets/${ticket.id}`} className="block">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="size-9 rounded-lg bg-brand-50 text-brand-700 grid place-items-center shrink-0">
              <Ticket className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink-900 line-clamp-1">
                {ticket.subject}
              </p>
              <p className="text-xs text-ink-500 mt-0.5">
                {TICKET_CATEGORY_LABELS[ticket.category] ?? ticket.category}
              </p>
            </div>
          </div>
          <ChevronLeft className="size-4 text-ink-300 group-hover:text-brand-600 transition-colors shrink-0 mt-1" />
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-ink-100">
          <Badge
            variant={TICKET_STATUS_TONE[ticket.status]}
            className="text-[10px]"
          >
            {TICKET_STATUS_LABELS[ticket.status] ?? ticket.status}
          </Badge>
          <span className="text-[10px] text-ink-400">#{ticket.id}</span>
        </div>
      </Link>

      {/* دکمه‌های ویرایش/حذف — بالای کارت، سمت چپ */}
      <div className="absolute top-2 left-2 z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <EditTicketDialog ticket={ticket} />
        <DeleteTicketButton id={ticket.id} subject={ticket.subject} />
      </div>
    </div>
  );
}
