import { NextResponse, type NextRequest } from "next/server";
import { TEAM } from "./lib/site";

// HTTP basic auth for the optional Vercel front end (docs/deployment.md §9). A no-op unless WEB_BASIC_AUTH
// ("user:password") is set; on the VM, Caddy does the same job. Changes need Jim's review (AGENTS.md §2).
// It also gives unknown /team/<slug> profiles a real 404: under Cache Components the page streams its shell before
// `notFound()` runs, so the page alone can only answer 200 with a noindex not-found body.

/** Velo must reach the webhook, and uptime checks the health route, without a password. */
const EXEMPT_PATHS = new Set(["/api/webhooks/velo", "/api/health"]);

/** One segment under /team without a dot: slugs have none, and the photos in public/team/ all do. */
const TEAM_PROFILE = /^\/team\/([^/.]+)\/?$/;
const TEAM_SLUGS = new Set(TEAM.map((member) => member.slug));

/** Compares two byte strings in time that depends only on their lengths, never on where they differ. */
function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  let diff = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

/** The decoded bytes of a `Basic <base64>` Authorization header, or null when absent or malformed. */
function basicCredentials(header: string | null): Uint8Array | null {
  const match = header?.match(/^Basic\s+([A-Za-z0-9+/]+={0,2})\s*$/i);
  if (!match) return null;
  try {
    return Uint8Array.from(atob(match[1]), (char) => char.charCodeAt(0));
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const expected = process.env.WEB_BASIC_AUTH;
  if (expected && !EXEMPT_PATHS.has(pathname)) {
    const provided = basicCredentials(request.headers.get("authorization"));
    if (!provided || !constantTimeEqual(provided, new TextEncoder().encode(expected))) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="TAPat"' },
      });
    }
  }

  // /404 renders the app's not-found page. Vercel serves that rewrite with the status it is given, 200 by default.
  const slug = TEAM_PROFILE.exec(pathname)?.[1];
  if (slug !== undefined && !TEAM_SLUGS.has(slug)) return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });

  return NextResponse.next();
}
