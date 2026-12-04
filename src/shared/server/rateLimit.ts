type Key = string;
type Bucket = { tokens: number; updatedAt: number };

const BUCKETS = new Map<Key, Bucket>();

/** Бакет считается протухшим, если за это время он успел полностью восстановиться. */
const IDLE_TTL_FACTOR = 2;

/** Раз в столько обращений подчищаем протухшие бакеты, чтобы Map не рос бесконечно. */
const SWEEP_EVERY = 500;

let callsSinceSweep = 0;

function sweep(now: number, windowMs: number) {
  for (const [key, bucket] of BUCKETS) {
    if (now - bucket.updatedAt > windowMs * IDLE_TTL_FACTOR) {
      BUCKETS.delete(key);
    }
  }
}

export function rateLimit(opts: { key: Key; limit: number; windowMs: number }) {
  const now = Date.now();

  if (++callsSinceSweep >= SWEEP_EVERY) {
    callsSinceSweep = 0;
    sweep(now, opts.windowMs);
  }

  const bucket = BUCKETS.get(opts.key) ?? { tokens: opts.limit, updatedAt: now };

  const elapsed = Math.max(0, now - bucket.updatedAt);
  const refillRate = opts.limit / opts.windowMs; // токенов в миллисекунду
  const refill = Math.floor(elapsed * refillRate);

  const tokens = Math.min(opts.limit, bucket.tokens + refill);
  // Сдвигаем метку только на «потраченное» время, иначе остаток миллисекунд теряется.
  const updated = refill > 0 ? bucket.updatedAt + Math.ceil(refill / refillRate) : bucket.updatedAt;

  if (tokens <= 0) {
    BUCKETS.set(opts.key, { tokens, updatedAt: updated });
    return { allowed: false };
  }

  BUCKETS.set(opts.key, { tokens: tokens - 1, updatedAt: updated });
  return { allowed: true };
}
