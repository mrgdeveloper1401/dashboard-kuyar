// app/dashboard/page.tsx
import { cookies } from "next/headers";
import { DashboardContent } from "./dashboard-content";
import { ACCESS_COOKIE } from "@/app/utils/config";
import { authApi } from "@/app/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "پنل کاربری | کوی یار",
  description: "داشبورد مدیریت حساب و دسترسی‌های شما در کوی یار",
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;

  if (!accessToken) {
    redirect("/login");
  }

  try {
    const userData = await authApi.me(accessToken);

    // پاس دادن داده به کامپوننت کلاینت
    return <DashboardContent user={userData} />;
  } catch (error) {
    console.log(error);
    // اگر توکن نامعتبر بود
    redirect("/login");
  }
}
