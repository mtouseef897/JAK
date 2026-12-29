import { NextResponse } from "next/server";

import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin/session";

const PUBLIC_PATHS = new Set(["/admin/login", "/api/admin/login"]);

function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api/");

  // Every state-changing admin request must come from this site's own pages.
  if (isApi && request.method !== "GET" && !sameOrigin(request)) {
    return NextResponse.json({ error: "Cross-site request blocked" }, { status: 403 });
  }

  if (PUBLIC_PATHS.has(pathname)) return NextResponse.next();

  const signedIn = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (signedIn) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  if (isApi) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  const loginUrl = new URL("/admin/login", request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
