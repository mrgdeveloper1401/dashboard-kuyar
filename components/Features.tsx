// components/Features.tsx
const features = [
  {
    title: "محیط امن و تأیید‌شده",
    desc: "همسایگان با تأیید آدرس خود به جمع شما می‌پیوندند تا فضایی امن فراهم شود.",
    icon: "🛡️",
    color: "from-brand-500 to-brand-700",
  },
  {
    title: "هوشمند از اخبار محله",
    desc: "با هشدارها و اخبار محلی از منابع معتبر به‌روز بمانید.",
    icon: "📰",
    color: "from-accent-500 to-accent-600",
  },
  {
    title: "کشف علاقه‌مندی‌های محلی",
    desc: "بهترین‌های محله را که همسایگان پیشنهاد داده‌اند کشف کنید.",
    icon: "⭐",
    color: "from-brand-400 to-accent-500",
  },
  {
    title: "ارتباط با همسایگان",
    desc: "با همسایه‌های خود در ارتباط باشید و در فعالیت‌های محلی شرکت کنید.",
    icon: "🤝",
    color: "from-brand-600 to-brand-800",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            چرا <span className="text-brand-600">همسایه‌یار</span>؟
          </h2>
          <p className="mt-3 text-ink-500">
            ابزارهایی ساده ولی قدرتمند برای ساختن محله‌ای بهتر
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-ink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br ${f.color} text-xl text-white shadow-md`}
              >
                {f.icon}
              </div>
              <h3 className="mt-5 text-base font-bold text-ink-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}