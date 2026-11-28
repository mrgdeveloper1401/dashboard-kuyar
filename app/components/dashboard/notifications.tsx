// app/components/dashboard/notifications.tsx
import { Bell, ShieldCheck, Megaphone, Sparkles } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";

const items = [
  { icon: ShieldCheck, title: "احراز هویت خود را تکمیل کنید", time: "همین حالا", tone: "warning" as const },
  { icon: Sparkles, title: "به کوی یار خوش آمدید 🎉", time: "۲ ساعت پیش", tone: "success" as const },
  { icon: Megaphone, title: "به‌زودی امکانات جدید در راه است", time: "دیروز", tone: "brand" as const },
];

const toneBadge = {
  warning: "accent" as const,
  success: "success" as const,
  brand: "brand" as const,
};

export function Notifications() {
  return (
    <div className="bg-surface rounded-lg border border-ink-200 shadow-sm">
      <div className="flex items-center justify-between p-5 border-b border-ink-200">
        <h3 className="font-bold text-ink-900 flex items-center gap-2">
          <Bell className="size-4 text-zing-600" />
          اعلان‌ها
        </h3>
        <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-zing-300 text-ink-900 text-xs font-extrabold ring-1 ring-zing-400/40">
          {items.length}
        </span>
      </div>
      <ul className="divide-y divide-ink-200">
        {items.map((n, i) => (
          <li
            key={i}
            className="flex items-start gap-3 p-4 hover:bg-zing-50 transition-colors"
          >
            <span className="size-9 rounded-lg bg-zing-200 text-brand-800 grid place-items-center shrink-0 ring-1 ring-zing-300/40">
              <n.icon className="size-4" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink-900 leading-relaxed">{n.title}</p>
              <p className="text-xs text-ink-400 mt-0.5">{n.time}</p>
            </div>
            <Badge variant={toneBadge[n.tone]} className="shrink-0 text-[10px]">
              {n.tone === "warning" ? "مهم" : n.tone === "success" ? "جدید" : "اطلاع"}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}