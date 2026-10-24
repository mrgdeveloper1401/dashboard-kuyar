// app/(auth)/layout.tsx
import Link from "next/link";
import { Home } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ink-50 flex flex-col">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-accent-200/40 blur-3xl" />
      </div>

      {/* Header */}
      <header className="p-6">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <span className="size-10 rounded-lg bg-brand-500 text-white grid place-items-center shadow-md group-hover:bg-brand-600 transition">
            <Home className="size-5" />
          </span>
          <span className="font-display font-extrabold text-xl text-ink-900">
            همسایه
          </span>
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-4 pb-12">
        <div className="w-full max-w-md">{children}</div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} کوی یار — تمامی حقوق محفوظ است.
      </footer>
    </div>
  );
}
