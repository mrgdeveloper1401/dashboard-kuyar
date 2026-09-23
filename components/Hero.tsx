// components/Hero.tsx
"use client";

import { useState } from "react";

export default function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-brand-50 via-white to-white">
      {/* پس‌زمینه تزئینی */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-xl -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        {/* متن و فرم */}
        <div className="text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-medium text-brand-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent-500" />
            محله‌ات را دوباره کشف کن
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            محله‌ات
            <span className="bg-linear-to-l from-brand-600 to-accent-500 bg-clip-text text-transparent">
              {" "}
              آشنا تر از همیشه
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-500 sm:text-lg">
            پلتفرمی امن برای همسایگان جهت معامله، مشاوره محلی، اطلاع از اخبار و
            ارتباط با همسایه‌ها.
          </p>

          {/* فرم ایمیل */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="آدرس ایمیل شما"
              className="h-12 w-full rounded-xl border border-ink-300 bg-white px-4 text-sm text-ink-900 shadow-sm outline-none transition focus:ring-2 focus:ring-brand-200"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-xl bg-brand-600 px-6 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700 active:scale-[0.98]"
            >
              ثبت‌نام
            </button>
          </form>

          <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-500">
            با ادامه ثبت‌نام، شما با{" "}
            <a href="#" className="underline hover:text-brand-600">
              سیاست حفظ حریم خصوصی
            </a>
            ،{" "}
            <a href="#" className="underline hover:text-brand-600">
              سیاست کوکی
            </a>{" "}
            و{" "}
            <a href="#" className="underline hover:text-brand-600">
              توافق‌نامه عضویت
            </a>{" "}
            موافقت می‌کنید.
          </p>

          <p className="mt-6 text-sm text-ink-700">
            صاحب کسب‌وکار هستید؟{" "}
            <a
              href="#"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              شروع کنید
            </a>
          </p>
        </div>

        {/* کارت بصری */}
        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl bg-linear-to-br from-brand-500 to-brand-700 p-1 shadow-2xl">
            <div className="grid h-full w-full place-items-center rounded-[1.4rem] bg-white">
              {/* تصویرسازی ساده */}
              <div className="w-full space-y-4 p-8">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-brand-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-2/3 rounded-full bg-ink-100" />
                    <div className="h-3 w-1/3 rounded-full bg-ink-100" />
                  </div>
                </div>
                <div className="h-40 w-full rounded-2xl bg-linear-to-br from-brand-100 to-accent-400/20" />
                <div className="flex gap-2">
                  <div className="h-8 flex-1 rounded-full bg-brand-600" />
                  <div className="h-8 flex-1 rounded-full bg-ink-100" />
                </div>
              </div>
            </div>
          </div>

          {/* برچسب شناور */}
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-white p-3 shadow-xl ring-1 ring-ink-100 sm:block">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-500/10 text-accent-600">
                ✓
              </span>
              <span className="text-xs font-semibold text-ink-700">
                تأیید آدرس
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
