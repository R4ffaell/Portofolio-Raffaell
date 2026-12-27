import { Redis } from "@upstash/redis";

// Page views are optional: without Redis credentials (local dev, preview
// builds) the site works and simply hides the counters.
const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
/** Also the fallback HMAC secret for visitor ids in /api/incr. */
export const redisToken =
  process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
/** Shared by the page reads here and the counter in app/api/incr/route.ts. */
export const redis =
  url && redisToken ? new Redis({ url, token: redisToken }) : null;

export const viewKey = (slug: string) => `pageviews:projects:${slug}`;

/** View counts by slug, or null when the counter is unavailable. */
export async function getViews(
  slugs: string[],
): Promise<Record<string, number> | null> {
  if (!redis || slugs.length === 0) return null;
  try {
    const counts = await redis.mget<(number | null)[]>(...slugs.map(viewKey));
    return Object.fromEntries(slugs.map((s, i) => [s, Number(counts[i] ?? 0)]));
  } catch (error) {
    console.error("Failed to fetch project views:", error);
    return null;
  }
}

export async function getViewCount(slug: string): Promise<number | null> {
  const views = await getViews([slug]);
  return views ? (views[slug] ?? 0) : null;
}
