// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // const token = request.cookies.get("access_token")?.value;
  // ...

  return NextResponse.next();
}