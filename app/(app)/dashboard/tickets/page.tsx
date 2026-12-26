// app/(app)/dashboard/tickets/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Ticket, ChevronLeft, ChevronRight } from "lucide-react";
import { ACCESS_COOKIE } from "@/app/utils/config";
import { ticketApi } from "@/app/lib/ticket";
import { Button } from "@/app/components/ui/button";
import { TicketCard } from "@/app/components/ticket/ticket-card";

export const metadata = { title: "تیکت‌های پشتیبانی | کوی یار" };

const PAGE_SIZE = 20;

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token) redirect("/login");

  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  let data;
  try {
    data = await ticketApi.list(token, page);
  } catch (e) {
    console.error(e);
    redirect("/login");
  }

  const totalPages = Math.max(1, Math.ceil(data.count / PAGE_SIZE));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 flex items-center gap-2">
            <Ticket className="size-5 text-brand-600" />
            تیکت‌های پشتیبانی
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            درخواست‌ها و گفتگوهای شما با پشتیبانی
          </p>
        </div>
        <Link href="/dashboard/tickets/new">
          <Button
            variant="accent"
            size="md"
            className="!text-ink-900 font-bold"
          >
            <Plus className="size-4" />
            تیکت جدید
          </Button>
        </Link>
      </div>

      {data.items.length === 0 ? (
        <div className="bg-surface rounded-lg border border-ink-200 p-10 text-center">
          <Ticket className="size-12 text-ink-300 mx-auto mb-3" />
          <p className="text-sm text-ink-500 mb-4">هنوز تیکتی ثبت نکرده‌اید</p>
          <Link href="/dashboard/tickets/new">
            <Button variant="accent" size="md">
              <Plus className="size-4" />
              ثبت اولین تیکت
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.items.map((t) => (
              <TicketCard key={t.id} ticket={t} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/dashboard/tickets?page=${Math.max(1, page - 1)}`}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm ${
                  page === 1
                    ? "pointer-events-none opacity-40 text-ink-400"
                    : "text-ink-700 hover:bg-zing-50"
                }`}
              >
                <ChevronRight className="size-4" />
                قبلی
              </Link>
              <span className="text-xs text-ink-500">
                صفحه {page} از {totalPages}
              </span>
              <Link
                href={`/dashboard/tickets?page=${Math.min(totalPages, page + 1)}`}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm ${
                  page === totalPages
                    ? "pointer-events-none opacity-40 text-ink-400"
                    : "text-ink-700 hover:bg-zing-50"
                }`}
              >
                بعدی
                <ChevronLeft className="size-4" />
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}
