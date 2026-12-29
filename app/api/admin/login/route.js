import { NextResponse } from "next/server";

import {
  SESSION_COOKIE,
  adminConfigured,
  createSessionToken,
  safeEqual,
  sessionCookieOptions,
} from "@/lib/admin/session";

export const dynamic = "force-dynamic";

// Best-effort brute-force brake. Serverless instances don't share memory, so
// this slows attackers down rather than stopping them; use a long password.
const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function clientKey(request) {
  return (request.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
}

export async function POST(request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Admin is not set up: ADMIN_PASSWORD and ADMIN_SESSION_SECRET (32+ characters) are required." },
      { status: 503 }
    );
  }

  const key = clientKey(request);
  const now = Date.now();
  const record = attempts.get(key);
  if (record && now - record.first < WINDOW_MS && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  let password = "";
  try {
    ({ password = "" } = await request.json());
  } catch {
    // fall through with an empty password
  }

  if (!safeEqual(password, process.env.ADMIN_PASSWORD)) {
    const next = record && now - record.first < WINDOW_MS ? record : { first: now, count: 0 };
    next.count += 1;
    attempts.set(key, next);
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  attempts.delete(key);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, await createSessionToken(), sessionCookieOptions());
  return response;
}
