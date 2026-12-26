// app/(app)/dashboard/tickets/[id]/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Ticket } from "lucide-react";
import { ACCESS_COOKIE } from "@/app/utils/config";
import { ticketApi, userApi } from "@/app/lib/ticket";
import { MessageList } from "@/app/components/ticket/message-list";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token) redirect("/login");

  const { id } = await params;
  const ticketId = Number(id);

  let messages;
  try {
    messages = await ticketApi.messages(token, ticketId, 1);
  } catch (e) {
    console.error(e);
    redirect("/dashboard/tickets");
  }

  // ─── enrichment: یک بار همه‌ی کاربران یکتا را batch بگیر ───
  const userIds = [...new Set(messages.items.map((m) => m.author_user_id))];
  const users = await userApi.usersBatch(token, userIds);
  const usersMap: Record<
    number,
    {
      username?: string | null;
      full_name?: string | null;
      avatar?: string | null;
    }
  > = {};
  for (const u of users) usersMap[u.id] = u;

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/tickets"
        className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900"
      >
        <ArrowRight className="size-4" />
        بازگشت به لیست تیکت‌ها
      </Link>

      <div className="bg-surface rounded-lg border border-ink-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Ticket className="size-5 text-brand-600" />
          <h1 className="text-lg font-extrabold text-ink-900">
            گفتگوی تیکت #{ticketId}
          </h1>
        </div>

        <MessageList
          ticketId={ticketId}
          initial={messages}
          usersMap={usersMap}
        />
      </div>
    </div>
  );
}
