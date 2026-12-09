export const QUOTE_LIMITS = {
  name: 100,
  phone: 30,
  email: 254,
  service: 100,
  notes: 2000,
  honeypot: 200,
} as const;

export const RATE_LIMIT = {
  windowMs: 15 * 60 * 1000,
  maxRequests: 8,
} as const;

const DIGIT_PHONE = /^\+?[\d\s().-]{7,30}$/;

export function isValidEmail(email: string) {
  if (email.length > QUOTE_LIMITS.email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Basic phone sanity: enough digits, no obvious garbage. */
export function isValidPhone(phone: string) {
  if (!phone || phone.length > QUOTE_LIMITS.phone) return false;
  if (!DIGIT_PHONE.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function clampField(value: string, max: number) {
  return value.trim().slice(0, max);
}

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

/** Simple in-memory rate limit (per Render instance). */
export function checkRateLimit(key: string): {
  allowed: boolean;
  retryAfterSec: number;
} {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now >= existing.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT.maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

/** Periodic cleanup so the Map does not grow unbounded in long-lived processes. */
export function pruneRateLimitBuckets(now = Date.now()) {
  for (const [key, bucket] of buckets) {
    if (now >= bucket.resetAt) buckets.delete(key);
  }
}
