// app/components/sections/hero.tsx
import Link from "next/link";
import { ArrowLeft, Users, Building2, ShieldCheck } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
      {/* پس‌زمینه decorative */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 size-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 size-[24rem] rounded-full bg-accent-200/40 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* متن */}
          <div className="text-center lg:text-right">
            <span className="inline-flex items-center gap-2 rounded-pill bg-brand-100 text-brand-700 px-4 py-1.5 text-sm font-medium mb-6">
              <span className="size-2 rounded-full bg-brand-500 animate-pulse" />
              پلتفرم محله‌ای نسل جدید
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-900 leading-tight mb-6">
              محله‌ات رو
              <span className="text-brand-500"> هوشمند </span>
              مدیریت کن
            </h1>

            <p className="text-lg text-ink-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              کوی یار، پلتفرم ارتباط همسایه‌ها و مدیریت هوشمند ساختمان. با کوی
              یار همسایه‌هات رو بشناس، خدمات بگیر، و با هم محله‌ات رو بهتر بساز.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
              <Link href="/auth/register">
                <Button size="lg" className="w-full sm:w-auto">
                  شروع کن — رایگان
                  <ArrowLeft className="size-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  بیشتر بدان
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-ink-500">
              <div className="flex items-center gap-1.5">
                <Users className="size-4 text-brand-500" />
                <span>+۱۰هزار کاربر</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Building2 className="size-4 text-brand-500" />
                <span>+۵۰۰ ساختمان</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand-500" />
                <span>احراز هویت امن</span>
              </div>
            </div>
          </div>

          {/* تصویر/ویژوال */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-lg border border-ink-200 bg-gradient-to-br from-brand-500 to-brand-700 aspect-[4/3] grid place-items-center text-white">
              <div className="text-center px-6">
                <Building2 className="size-20 mx-auto mb-4 opacity-90" />
                <p className="font-display font-bold text-2xl">
                  محله‌ای برای همه
                </p>
                <p className="text-sm opacity-80 mt-2">
                  تصویر/illustration اصلی اینجا قرار می‌گیرد
                </p>
              </div>
            </div>

            {/* Floating card 1 */}
            <div className="absolute -top-4 -left-4 bg-surface rounded-lg shadow-lg p-3 border border-ink-200 hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-full bg-brand-100 text-brand-600 grid place-items-center text-sm font-bold">
                  م
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink-900">محمد</p>
                  <p className="text-[10px] text-ink-500">ساکن برج ۲</p>
                </div>
              </div>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -bottom-4 -right-4 bg-surface rounded-lg shadow-lg p-3 border border-ink-200 hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-full bg-accent-100 text-accent-700 grid place-items-center text-sm font-bold">
                  س
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink-900">سارا</p>
                  <p className="text-[10px] text-ink-500">مدیر ساختمان</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
