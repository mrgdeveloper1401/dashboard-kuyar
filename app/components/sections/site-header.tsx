// components/sections/site-header.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink-300/40 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* لوگو */}
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white font-bold shadow-md ring-2 ring-zing-300">
            هـ
          </div>
          <span className="hidden text-lg font-bold text-ink-900 sm:inline">
            کوی یار
          </span>
        </Link>

        {/* ناوبری */}
        <nav className="hidden items-center gap-6 md:flex">
          {["محله من", "اعلان‌ها", "خرید و فروش", "مشاغل محلی"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-medium text-ink-700 transition hover:text-brand-600 hover:underline decoration-zing-400 decoration-2 underline-offset-4"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* دکمه‌ها */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push("/login")}
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 sm:block"
          >
            ورود
          </button>
          <button
            onClick={() => router.push("/register")}
            className="rounded-full bg-zing-300 px-4 py-2 text-sm font-bold text-ink-900 shadow-zing transition hover:bg-zing-400"
          >
            ثبت‌نام
          </button>
        </div>
      </div>
    </header>
  );
}