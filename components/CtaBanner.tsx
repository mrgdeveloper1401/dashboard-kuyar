// components/CtaBanner.tsx
export default function CtaBanner() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-l from-brand-700 via-brand-600 to-accent-500 px-6 py-14 text-center shadow-2xl sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />
        <h2 className="relative text-2xl font-extrabold text-white sm:text-3xl">
          امروز به محله‌ات بپیوند
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85">
          هزاران همسایه همین حالا در حال گفتگو، معامله و کمک به یکدیگرند.
        </p>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="h-12 w-full rounded-xl bg-white px-8 text-sm font-bold text-brand-700 shadow-md transition hover:bg-brand-50 sm:w-auto">
            ثبت‌نام رایگان
          </button>
          <button className="h-12 w-full rounded-xl border border-white/40 px-8 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto">
            اطلاعات بیشتر
          </button>
        </div>
      </div>
    </section>
  );
}