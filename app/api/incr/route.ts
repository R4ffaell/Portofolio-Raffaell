import { NextResponse } from "next/server";
import { redis, redisToken, viewKey } from "../../lib/views";

// App Router route handler on the default Node.js runtime (the Pages Router
// edge API route it replaces relied on the deprecated Edge Runtime and req.ip).

// Counting is optional: without Redis credentials the endpoint just acknowledges.

// Only real, published projects can be counted (list built in next.config.mjs),
// so callers cannot create arbitrary Redis keys.
const SLUGS = new Set((process.env.PROJECT_SLUGS ?? "").split(",").filter(Boolean));

// Set in next.config.mjs when the build runs on Vercel (the only platform whose
// client-IP header we trust).
const TRUST_PLATFORM_IP = process.env.TRUST_PLATFORM_IP === "1";

// Per-visitor request cap across all projects, per minute.
const RATE_LIMIT = 30;

const accepted = () => new NextResponse(null, { status: 202 });

/**
 * Keyed hash of the IP. The key mixes a server-side secret with today's date,
 * so the stored value cannot be reversed by hashing every IPv4 address and
 * cannot be linked across days.
 */
async function visitorId(ip: string, day: string): Promise<string> {
  const secret = process.env.IP_HASH_SECRET || redisToken || "";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`${secret}:${day}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const usePost = () =>
  new NextResponse("use POST", { status: 405, headers: { Allow: "POST" } });

export const GET = usePost;
export const PUT = usePost;
export const PATCH = usePost;
export const DELETE = usePost;

export async function POST(req: Request): Promise<NextResponse> {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return new NextResponse("must be json", { status: 415 });
  }

  let slug: unknown;
  try {
    ({ slug } = await req.json());
  } catch {
    return new NextResponse("invalid json", { status: 400 });
  }
  if (typeof slug !== "string" || !SLUGS.has(slug)) {
    return new NextResponse("unknown project", { status: 404 });
  }

  if (!redis) return accepted();

  // Vercel's proxy sets x-real-ip (overwriting any client value), so it is
  // only trusted on builds made by Vercel; anywhere else a client could forge
  // it. Without a trustworthy IP we cannot deduplicate, so we don't count at all.
  const ip = TRUST_PLATFORM_IP ? req.headers.get("x-real-ip") : null;
  if (!ip) return accepted();

  try {
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const minute = Math.floor(now.getTime() / 60_000);
    const id = await visitorId(ip, day);

    const rateKey = `ratelimit:incr:${id}:${minute}`;
    const [hits] = await redis
      .pipeline()
      .incr(rateKey)
      .expire(rateKey, 60)
      .exec<[number, number]>();
    if (hits > RATE_LIMIT) {
      return new NextResponse("too many requests", {
        status: 429,
        headers: { "Retry-After": "60" },
      });
    }

    // One count per visitor per project per day.
    const isNew = await redis.set(["deduplicate", id, slug].join(":"), 1, {
      nx: true,
      ex: 24 * 60 * 60,
    });
    if (isNew) await redis.incr(viewKey(slug));
  } catch (error) {
    // A view counter must never surface as an error to the visitor.
    console.error("Failed to record page view:", error);
  }
  return accepted();
}
