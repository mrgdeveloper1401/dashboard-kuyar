// app/(app)/layout.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Home,
  LogOut,
  User as UserIcon,
  KeyRound,
  ShieldCheck,
  ChevronDown,
  LayoutDashboard,
  Users,
  Wrench,
  MessageCircle,
} from "lucide-react";

import { useAuth } from "@/app/lib/auth-context";
import { Spinner } from "@/app/components/ui/spinner";
import { Badge } from "@/app/components/ui/badge";
import { Avatar } from "@/app/components/ui/avatar";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
} from "@/app/components/ui/dropdown";

const nav = [
  { href: "/dashboard", label: "پنل", icon: LayoutDashboard },
  { href: "/neighbors", label: "همسایه‌ها", icon: Users },
  { href: "/services", label: "خدمات", icon: Wrench },
  { href: "/messages", label: "پیام‌ها", icon: MessageCircle },
  { href: "/profile", label: "پروفایل", icon: UserIcon },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading, user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // React.useEffect(() => {
  //   if (!loading && !isAuthenticated) {
  //     router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  //   }
  // }, [loading, isAuthenticated, router, pathname]);

  // if (loading || !isAuthenticated) {
  //   return (
  //     <div className="min-h-screen grid place-items-center bg-ink-50">
  //       <Spinner className="size-10" />
  //     </div>
  //   );
  // }

  const isManager = user?.role === "Manager";

  return (
    <div className="min-h-screen bg-ink-50">
      {/* ─── Topbar ─── */}
      <header className="bg-surface border-b border-ink-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 shrink-0"
          >
            <span className="size-9 rounded-lg bg-brand-500 text-white grid place-items-center">
              <Home className="size-5" />
            </span>
            <span className="font-display font-extrabold text-lg text-ink-900 hidden sm:block">
              کوی یار
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-md transition-colors ${
                    active
                      ? "bg-brand-50 text-brand-700 font-semibold"
                      : "text-ink-600 hover:bg-ink-100"
                  }`}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User dropdown */}
          <Dropdown>
            <DropdownTrigger className="flex items-center gap-2 rounded-md hover:bg-ink-100 px-2 py-1.5 transition-colors">
              <Avatar name={user?.username} phone={user?.phone} size="sm" />
              <div className="hidden sm:flex flex-col items-start text-xs leading-tight">
                <span className="font-semibold text-ink-900">
                  {user?.username || user?.phone}
                </span>
                <Badge
                  variant={isManager ? "accent" : "brand"}
                  className="mt-0.5 text-[10px]"
                >
                  {isManager ? "مدیر" : "ساکن"}
                </Badge>
              </div>
              <ChevronDown className="size-4 text-ink-500" />
            </DropdownTrigger>

            <DropdownContent align="end" className="min-w-56">
              {/* User info */}
              <div className="px-3 py-3 border-b border-ink-200">
                <p className="text-sm font-semibold text-ink-900 truncate">
                  {user?.username || user?.phone}
                </p>
                <p className="text-xs text-ink-500 mt-0.5">{user?.phone}</p>
              </div>

              <div className="py-1">
                <DropdownItem onClick={() => router.push("/dashboard")}>
                  <LayoutDashboard className="size-4 text-ink-500" />
                  پنل کاربری
                </DropdownItem>
                <DropdownItem onClick={() => router.push("/profile")}>
                  <UserIcon className="size-4 text-ink-500" />
                  پروفایل من
                </DropdownItem>
                <DropdownItem onClick={() => router.push("/auth/verify")}>
                  <ShieldCheck className="size-4 text-ink-500" />
                  احراز هویت
                </DropdownItem>
                <DropdownItem onClick={() => router.push("/reset-password")}>
                  <KeyRound className="size-4 text-ink-500" />
                  تغییر رمز عبور
                </DropdownItem>
              </div>

              <DropdownSeparator />

              <DropdownItem
                onClick={logout}
                className="text-danger hover:bg-danger/10"
              >
                <LogOut className="size-4" />
                خروج از حساب
              </DropdownItem>
            </DropdownContent>
          </Dropdown>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6">{children}</main>
    </div>
  );
}
