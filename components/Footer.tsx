// components/Footer.tsx
export default function Footer() {
  const cols = [
    { title: "محصول", links: ["ویژگی‌ها", "امنیت", "اپلیکیشن"] },
    { title: "شرکت", links: ["درباره ما", "فرصت‌های شغلی", "تماس"] },
    { title: "قوانین", links: ["حریم خصوصی", "شرایط استفاده", "کوکی‌ها"] },
    { title: "پشتیبانی", links: ["راهنما", "انجمن", "گزارش مشکل"] },
  ];

  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 font-bold text-white">
                هـ
              </div>
              <span className="font-bold text-ink-900">همسایه‌یار</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-500">
              پلتفرم اجتماعی همسایگان برای ارتباط، معامله و کشف محله.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-bold text-ink-900">{c.title}</h4>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ink-500 transition hover:text-brand-600"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink-100 pt-6 sm:flex-row">
          <p className="text-xs text-ink-500">
            © ۱۴۰۳ همسایه‌یار — تمامی حقوق محفوظ است.
          </p>
          <div className="flex gap-4 text-xs text-ink-500">
            <a href="#" className="hover:text-brand-600">
              قوانین
            </a>
            <a href="#" className="hover:text-brand-600">
              حریم خصوصی
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}