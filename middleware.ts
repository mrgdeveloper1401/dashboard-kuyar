// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
// import { baseUrl } from "./app/utils/config";

export async function middleware(request: NextRequest) {
  // const token = request.cookies.get("token")?.value;
  // const refreshToken = request.cookies.get("refresh_token")?.value;

  // const loginUrl = new URL("/login", request.url);

  // if (!token && !refreshToken) {
  //   return NextResponse.redirect(loginUrl);
  // }

  // if (!token && refreshToken) {
  //   try {
  //     // درخواست به بک‌اند برای گرفتن توکن جدید (از fetch استفاده می‌کنیم چون در Edge هستیم)
  //     const res = await fetch(`${baseUrl}/auth/token/refresh`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ refresh: refreshToken }),
  //     });

  //     if (res.ok) {
  //       const data = await res.json();
  //       const newAccess = data.access;
  //       const expireDate = data.access_token_life_time;

  //       // ساخت پاسخ برای ادامه مسیر
  //       const response = NextResponse.next();

  //       // ست کردن کوکی جدید در پاسخ
  //       response.cookies.set("token", newAccess, {
  //         httpOnly: true,
  //         secure: process.env.NODE_ENV === "production",
  //         sameSite: "lax",
  //         path: "/",
  //         expires: new Date(expireDate),
  //       });

  //       return response;
  //     } else {
  //       // اگر رفرش توکن هم منقضی شده بود، کوکی‌ها را پاک کن و بفرست لاگین
  //       const response = NextResponse.redirect(new URL("/login", request.url));
  //       response.cookies.delete("token");
  //       response.cookies.delete("refresh_token");
  //       return response;
  //     }
  //   } catch (error) {
  //     // در صورت خطای شبکه
  //     return NextResponse.redirect(new URL("/login", request.url));
  //   }
  // }

  return NextResponse.next();
}

// export const config = {
//   matcher: ["/dashboard", "/dashboard/:path"],
// };
