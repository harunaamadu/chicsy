import { NextResponse } from "next/server";
import NextAuth from "next-auth";

import authConfig from "@/auth.config";
import { getSafeRedirect } from "@/features/auth/lib/safe-redirect";

const { auth } = NextAuth(authConfig);

const AUTH_ROUTES = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];
const PROTECTED_ROUTES = ["/account", "/checkout"];
const ADMIN_ROUTES = ["/admin"];

const matches = (pathname: string, routes: string[]) =>
  routes.some((r) => pathname === r || pathname.startsWith(`${r}/`));

export default auth((req) => {
  const { nextUrl } = req;
  const { pathname, search } = nextUrl;
  const user = req.auth?.user;

  // 1. Signed-in users don't need the auth pages
  if (user && matches(pathname, AUTH_ROUTES)) {
    const target = getSafeRedirect(nextUrl.searchParams.get("callbackUrl"));
    return NextResponse.redirect(new URL(target, nextUrl));
  }

  // 2. Signed-out users are sent to sign in, then returned to where they were
  if (!user && (matches(pathname, PROTECTED_ROUTES) || matches(pathname, ADMIN_ROUTES))) {
    const signInUrl = new URL("/sign-in", nextUrl);
    signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(signInUrl);
  }

  // 3. Admin only
  if (matches(pathname, ADMIN_ROUTES) && user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  return NextResponse.next();
});

// Run only on the routes above, so the rest of the site stays fully static and cacheable
export const config = {
  matcher: [
    "/account/:path*",
    "/checkout/:path*",
    "/admin/:path*",
    "/sign-in",
    "/sign-up",
    "/forgot-password",
    "/reset-password",
  ],
};