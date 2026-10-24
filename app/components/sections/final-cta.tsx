// app/components/sections/final-cta.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function FinalCta() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white p-10 sm:p-16 text-center shadow-lg">
          {/* Decorative */}
          <div className="absolute top-0 right-0 size-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-0 left-0 size-64 rounded-full bg-accent-500/20 blur-2xl" />

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              آماده‌ای محله‌ات رو بهتر کنی؟
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              همین الان ثبت‌نام کن و به هزاران همسایه‌ای بپیوند که با کوی یار
              محله‌شون رو هوشمندتر کردن.
            </p>
            <Link href="/auth/register">
              <Button
                size="lg"
                variant="accent"
                className="!text-ink-900 font-bold"
              >
                شروع کن — رایگان
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
