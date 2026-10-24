// app/(app)/services/page.tsx
"use client";

import {
  Wrench,
  Zap,
  Droplet,
  Paintbrush,
  Hammer,
  Sparkles,
  Car,
  Truck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";

const categories = [
  { icon: Wrench, title: "تعمیرات", desc: "تعمیرکار عمومی" },
  { icon: Zap, title: "برق", desc: "برق‌کار و تأسیسات" },
  { icon: Droplet, title: "لوله‌کشی", desc: "لوله‌کش و آبگرمکن" },
  { icon: Paintbrush, title: "نقاشی", desc: "نقاشی ساختمان" },
  { icon: Hammer, title: "نجاری", desc: "نجار و کابینت" },
  { icon: Sparkles, title: "نظافت", desc: "نظافت منزل و ساختمان" },
  { icon: Car, title: "خودرو", desc: "مکانیکی و سرویس" },
  { icon: Truck, title: "باربری", desc: "اسباب‌کشی و حمل" },
];

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 flex items-center gap-2">
          <Wrench className="size-6 text-brand-600" />
          خدمات
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          متخصصین قابل اعتماد محله شما
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((c) => (
          <Card
            key={c.title}
            className="p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
          >
            <div className="size-12 rounded-lg bg-brand-50 text-brand-600 grid place-items-center mb-3 group-hover:bg-brand-500 group-hover:text-white transition-colors">
              <c.icon className="size-6" />
            </div>
            <h3 className="font-bold text-ink-900 text-sm mb-0.5">{c.title}</h3>
            <p className="text-xs text-ink-500">{c.desc}</p>
            <Badge variant="accent" className="mt-3 text-[10px]">
              به‌زودی
            </Badge>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-ink-500 max-w-md mx-auto leading-relaxed">
            🚀 بخش خدمات در حال توسعه است. به‌زودی می‌تونید متخصصین محله خود رو
            پیدا کنید، امتیازدهی کنید و به‌صورت امن رزرو کنید.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
