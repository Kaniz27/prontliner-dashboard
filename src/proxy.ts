import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/user/login", "/user/register"];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ✅ Allow public routes if no token
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    const token = req.cookies.get("access_token")?.value;
    if (token) {
      // Token exists → redirect to dashboard
      const url = req.nextUrl.clone();
      url.pathname = "/user/dashboard";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // ✅ Protected routes
  const token = req.cookies.get("access_token")?.value;
  if (!token) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/user/login";
    loginUrl.searchParams.set("unauthorized", "true");
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/user/:path*", "/user"], // all /user routes
};
