// app/components/ticket/message-list.tsx
"use client";

import { useState } from "react";
import { Send, Loader2, User as UserIcon } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  PaginatedResponse,
  SupportTicketMessageOut,
} from "@/app/types/ticket.type";

const inputClass =
  "w-full rounded-md border border-ink-200 bg-surface px-3 py-2 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 disabled:opacity-50";

type UserMini = {
  username?: string | null;
  full_name?: string | null;
  avatar?: string | null;
};

type Props = {
  ticketId: number;
  initial: PaginatedResponse<SupportTicketMessageOut>;
  usersMap: Record<number, UserMini>;
};

export function MessageList({ ticketId, initial, usersMap }: Props) {
  const [messages, setMessages] = useState(initial.items);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setError(null);
    setSending(true);
    try {
      const res = await fetch(`/api/v1/ticket/${ticketId}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: body.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          data?.detail || data?.message || data?.error || "خطا در ارسال پیام",
        );
        return;
      }
      setMessages((m) => [...m, data]);
      setBody("");
    } catch {
      setError("خطا در ارتباط با سرور");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4">
      {messages.length === 0 ? (
        <p className="text-sm text-ink-400 text-center py-8">
          هنوز پیامی در این تیکت نیست
        </p>
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => {
            const u = usersMap[m.author_user_id];
            const displayName =
              u?.full_name || u?.username || `کاربر #${u.username}`;
            return (
              <li key={m.id} className="flex items-start gap-3">
                <span className="size-8 rounded-full bg-brand-50 text-brand-700 grid place-items-center shrink-0">
                  <UserIcon className="size-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-ink-700">
                    {displayName}
                  </p>
                  <div className="mt-1 rounded-lg border border-ink-200 bg-ink-50 p-3 text-sm text-ink-800 whitespace-pre-line leading-relaxed">
                    {m.body}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}

      <form onSubmit={sendMessage} className="flex items-end gap-2">
        <textarea
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className={`${inputClass} min-h-20 flex-1`}
          placeholder="پیام خود را بنویسید..."
          disabled={sending}
        />
        <Button type="submit" variant="accent" size="md" disabled={sending}>
          {sending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          ارسال
        </Button>
      </form>
    </div>
  );
}
