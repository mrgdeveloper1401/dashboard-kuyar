// app/api/v1/users/batch/route.ts
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ACCESS_COOKIE, baseUrl } from "@/app/utils/config";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const ids = searchParams.get("ids");
  if (!ids) return NextResponse.json({ items: [] });

  try {
    const res = await fetch(`${baseUrl}/auth/users_batch/?ids=${ids}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ items: [] });
    const data = await res.json();
    return NextResponse.json({ items: Array.isArray(data) ? data : [] });
  } catch {
    return NextResponse.json({ items: [] }, { status: 500 });
  }
}
