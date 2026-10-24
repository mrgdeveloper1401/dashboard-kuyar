// app/components/sections/stats-bar.tsx
import { Users, Building2, MapPin, MessageSquare } from "lucide-react";

const stats = [
  { icon: Users, value: "+۱۰هزار", label: "کاربر فعال" },
  { icon: Building2, value: "+۵۰۰", label: "ساختمان" },
  { icon: MapPin, value: "+۱۲۰", label: "محله" },
  { icon: MessageSquare, value: "+۵۰هزار", label: "پیام همسایگی" },
];

export function StatsBar() {
  return (
    <section className="border-y border-ink-200 bg-surface/60">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="inline-flex items-center justify-center size-12 rounded-lg bg-brand-50 text-brand-600 mb-3">
                <s.icon className="size-6" />
              </div>
              <p className="text-2xl font-extrabold text-ink-900">{s.value}</p>
              <p className="text-sm text-ink-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
