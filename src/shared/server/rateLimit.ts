type Key = string;
type Bucket = { tokens: number; updatedAt: number };

const BUCKETS = new Map<Key, Bucket>();

export function rateLimit(opts: { key: Key; limit: number; windowMs: number }) {
  const now = Date.now();
  const bucket = BUCKETS.get(opts.key) ?? { tokens: opts.limit, updatedAt: now };

  const elapsed = now - bucket.updatedAt;
  const refill = Math.floor((elapsed / opts.windowMs) * opts.limit);
  const tokens = Math.min(opts.limit, bucket.tokens + (refill > 0 ? refill : 0));
  const updated = refill > 0 ? now : bucket.updatedAt;

  if (tokens <= 0) {
    BUCKETS.set(opts.key, { tokens, updatedAt: updated });
    return { allowed: false };
  }

  BUCKETS.set(opts.key, { tokens: tokens - 1, updatedAt: updated });
  return { allowed: true };
}
