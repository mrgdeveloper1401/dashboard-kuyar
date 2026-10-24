// app/components/auth/auth-shell.tsx
import Link from "next/link";
import { Home } from "lucide-react";
import { AuthIllustration } from "./auth-illustration";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  /** متن پایین فرم (مثلاً "حساب نداری؟ ثبت‌نام کن") */
  footer?: React.ReactNode;
  /** آیکون/تصویر بالای فرم */
  badge?: React.ReactNode;
}

export function AuthShell({
  title,
  description,
  children,
  footer,
  badge,
}: AuthShellProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-ink-50">
      {/* ─── پنل فرم (راست در RTL) ─── */}
      <div className="flex flex-col p-6 sm:p-10 lg:p-12">
        {/* لوگو */}
        <Link href="/" className="inline-flex items-center gap-2 w-fit group">
          <span className="size-10 rounded-lg bg-brand-500 text-white grid place-items-center shadow-md group-hover:bg-brand-600 transition">
            <Home className="size-5" />
          </span>
          <span className="font-display font-extrabold text-xl text-ink-900">
            کوی یار
          </span>
        </Link>

        {/* محتوا */}
        <div className="flex-1 flex items-center justify-center py-10">
          <div className="w-full max-w-md">
            {/* badge (اختیاری) */}
            {badge && <div className="flex justify-center mb-6">{badge}</div>}

            {/* عنوان */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-extrabold text-ink-900 mb-2">
                {title}
              </h1>
              <p className="text-ink-500 text-sm leading-relaxed">
                {description}
              </p>
            </div>

            {/* فرم */}
            <div className="bg-surface rounded-lg border border-ink-200 shadow-sm p-6 sm:p-8">
              {children}
            </div>

            {/* footer */}
            {footer && (
              <div className="mt-6 text-center text-sm text-ink-500">
                {footer}
              </div>
            )}
          </div>
        </div>

        {/* footer پایین */}
        <p className="text-center text-xs text-ink-400">
          © {new Date().getFullYear()} کوی یار — تمامی حقوق محفوظ است.
        </p>
      </div>

      {/* ─── پنل برند (چپ در RTL) ─── */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800">
        {/* pattern نقطه‌ای */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {/* حباب‌های blur */}
        <div className="absolute -top-24 -right-24 size-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-80 rounded-full bg-accent-500/20 blur-3xl" />

        <div className="relative flex flex-col items-center justify-center p-12 text-white w-full">
          <AuthIllustration />

          <div className="mt-8 text-center max-w-sm">
            <h2 className="text-2xl font-extrabold mb-2">
              به محله‌ی هوشمند خوش آمدی
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              با کوی یار همسایه‌هات رو بشناس، خدمات بگیر، و با هم محله‌ات رو
              بهتر بساز.
            </p>
          </div>

          {/* trust indicators */}
          <div className="mt-8 flex items-center gap-6 text-xs text-white/60">
            <span>✓ احراز هویت امن</span>
            <span>✓ رایگان</span>
            <span>✓ پشتیبانی ۲۴/۷</span>
          </div>
        </div>
      </div>
    </div>
  );
}
