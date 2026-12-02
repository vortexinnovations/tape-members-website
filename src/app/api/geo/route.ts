import { NextRequest, NextResponse } from "next/server";

/**
 * Which country is this connection in?
 *
 * The Tape Members app asks this once per session to choose a member's
 * first location (Tape London / Lagos / Mykonos / Monaco): the country
 * of the connection is looked up in a list the owner edits in the app.
 * Plan: tape_members/docs/LOCATIONS_PLAN.md, section 5.
 *
 * Vercel adds `x-vercel-ip-country` (ISO 3166-1 alpha-2) to every
 * request at no cost and with no daily limit, which is why this lives
 * here and not behind a geo-IP service.
 *
 * - Nothing is stored or logged, and the request carries no account.
 * - Never cached: the answer belongs to the caller's own connection.
 * - Anything that is not two letters comes back as "" (the app then
 *   falls back to the phone's time zone, then its own default).
 * - CORS is open because the admin site (Flutter web) calls it too.
 *
 * The media worker has the same route as a second source
 * (tape-media…workers.dev/geo). The app tries this one first.
 */

export const dynamic = "force-dynamic";

const HEADERS = {
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(request: NextRequest) {
  const raw = (request.headers.get("x-vercel-ip-country") || "")
    .trim()
    .toUpperCase();
  const country = /^[A-Z]{2}$/.test(raw) && raw !== "XX" ? raw : "";
  return NextResponse.json({ country }, { headers: HEADERS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: HEADERS });
}
