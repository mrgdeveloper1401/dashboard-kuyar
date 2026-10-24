// app/components/sections/features.tsx
import {
  Users,
  ShieldCheck,
  Wrench,
  MessageCircle,
  Bell,
  Calendar,
} from "lucide-react";
import { Card } from "@/app/components/ui/card";

const features = [
  {
    icon: Users,
    title: "ارتباط همسایه‌ها",
    desc: "با همسایه‌های ساختمانت آشنا شو، همکاری کن و با هم محله‌ات رو بهتر بساز.",
  },
  {
    icon: ShieldCheck,
    title: "احراز هویت امن",
    desc: "با سامانه شاهکار، هویت همه کاربران تأیید می‌شه تا محیطی امن داشته باشی.",
  },
  {
    icon: Wrench,
    title: "خدمات و متخصصین",
    desc: "به راحتی استادکار، تعمیرکار و متخصص قابل اعتماد پیدا کن.",
  },
  {
    icon: MessageCircle,
    title: "گفتگو و اطلاع‌رسانی",
    desc: "پیام‌رسانی مستقیم با همسایه‌ها و مدیر ساختمان، همه در یک جا.",
  },
  {
    icon: Bell,
    title: "اعلان‌های هوشمند",
    desc: "از هزینه‌های ساختمان، جلسات و اطلاعیه‌ها باخبر بمون.",
  },
  {
    icon: Calendar,
    title: "رزرو امکانات",
    desc: "سالن اجتماعات، پارکینگ مهمان، استخر و... رو آنلاین رزرو کن.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-brand-600 mb-2 block">
            امکانات
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 mb-4">
            هرچی برای یک محله‌ی بهتر لازم داری
          </h2>
          <p className="text-ink-500 leading-relaxed">
            کوی یار تمام ابزارهایی که برای ارتباط، مدیریت و همکاری در محله
            نیاز داری رو در یک پلتفرم جمع کرده.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card
              key={f.title}
              className="p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="size-12 rounded-lg bg-brand-50 text-brand-600 grid place-items-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                <f.icon className="size-6" />
              </div>
              <h3 className="text-lg font-bold text-ink-900 mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}