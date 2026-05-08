import { NextRequest, NextResponse } from "next/server";

export function middleware(
  request: NextRequest
) {
  const token =
    request.cookies.get("token")?.value;

  const isDashboardRoute =
    request.nextUrl.pathname.startsWith(
      "/admin/dashboard"
    );

  // Protect dashboard
  if (isDashboardRoute) {
    // No token
    if (!token) {
      return NextResponse.redirect(
        new URL("/admin", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*"],
};