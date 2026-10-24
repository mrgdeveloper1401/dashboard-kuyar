// app/components/sections/testimonials.tsx
import { Star } from "lucide-react";
import { Card } from "@/app/components/ui/card";

const testimonials = [
  {
    name: "رضا محمدی",
    role: "ساکن برج نگین",
    text: "از وقتی کوی یار اومده، ارتباط با مدیر ساختمون و همسایه‌ها خیلی راحت‌تر شده. دیگه خبری از پیام‌های پراکنده توی گروه‌ها نیست.",
    initial: "ر",
  },
  {
    name: "مریم کریمی",
    role: "مدیر ساختمان",
    text: "مدیریت هزینه‌ها، اطلاع‌رسانی و پیگیری تعمیرات ساختمونم رو خیلی ساده‌تر کرده. واقعاً ارزشش رو داره.",
    initial: "م",
  },
  {
    name: "علی رضایی",
    role: "ساکن محله ولنجک",
    text: "با کوی یار همسایه‌های جدیدم رو شناختم و تونستیم با هم برای بهبود محله قدم برداریم. حس تعلق خیلی بیشتری دارم.",
    initial: "ع",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-brand-600 mb-2 block">
            نظرات کاربران
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 mb-4">
            همسایه‌ها چه می‌گویند؟
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>
              <p className="text-sm text-ink-700 leading-relaxed mb-6">
                «{t.text}»
              </p>
              <div className="flex items-center gap-3">
                <span className="size-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-bold">
                  {t.initial}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{t.name}</p>
                  <p className="text-xs text-ink-500">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
