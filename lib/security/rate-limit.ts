import { createHash } from 'node:crypto';

/**
 * Sliding-window rate limiter (PRD §11.1).
 *
 * The default store is in-memory: correct for a single Node server (e.g. `next start`, a container or VM).
 * On serverless/multi-instance hosting, replace `store` with a shared implementation (e.g. Redis/Upstash)
 * that satisfies `RateLimitStore`.
 */
export interface RateLimitStore {
  hit(key: string, windowMs: number, now: number): Promise<number> | number;
}

export class MemoryStore implements RateLimitStore {
  private hits = new Map<string, number[]>();
  hit(key: string, windowMs: number, now: number): number {
    const list = (this.hits.get(key) ?? []).filter((t) => now - t < windowMs);
    list.push(now);
    this.hits.set(key, list);
    if (this.hits.size > 10_000) this.prune(windowMs, now);
    return list.length;
  }
  private prune(windowMs: number, now: number) {
    for (const [k, v] of this.hits) if (!v.some((t) => now - t < windowMs)) this.hits.delete(k);
  }
}

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
  store?: RateLimitStore;
}

export function createRateLimiter({ limit, windowMs, store = new MemoryStore() }: RateLimitOptions) {
  return async (identifier: string, now = Date.now()) => {
    // Hash the identifier so raw IP addresses are never kept in memory.
    const key = createHash('sha256').update(identifier).digest('base64url').slice(0, 22);
    const count = await store.hit(key, windowMs, now);
    return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
  };
}

/** Best-effort client IP from proxy headers. Configure your proxy/CDN to set these reliably. */
export function clientIp(headers: Headers): string {
  const xff = headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0]!.trim();
  return headers.get('x-real-ip') ?? 'unknown';
}
