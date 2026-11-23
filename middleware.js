import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./lib/auth";

// Page-level guards. API routes check their own permissions.
const RULES = [
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/dashboard", roles: ["developer", "admin"] },
  { prefix: "/account" },
  { prefix: "/library" },
  { prefix: "/wishlist" },
  { prefix: "/cart" },
  { prefix: "/checkout" },
];

export async function middleware(request) {
  const { pathname, search } = request.nextUrl;
  // Legacy capitalised route. Handled here because next.config redirects match case-insensitively.
  if (pathname === "/Games") return NextResponse.redirect(new URL(`/games${search}`, request.url), 308);

  const rule = RULES.find((r) => pathname === r.prefix || pathname.startsWith(`${r.prefix}/`));
  if (!rule) return NextResponse.next();

  const user = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (!user) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }
  if (rule.roles && !rule.roles.includes(user.role)) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/Games", "/admin/:path*", "/dashboard/:path*", "/account/:path*", "/library/:path*", "/wishlist/:path*", "/cart/:path*", "/checkout/:path*"],
};
