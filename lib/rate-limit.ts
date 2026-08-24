// Very small in-memory rate limiter for the admin login endpoint.
//
// This is intentionally simple (no Redis/KV, no third-party service) — it's
// meant to blunt naive brute-force attempts on a small nonprofit site, not
// to be a hardened defense. It resets whenever the server process restarts
// (e.g. a new deploy), and won't coordinate across multiple server
// instances — both acceptable tradeoffs for this project's scale.

const MAX_ATTEMPTS = 5
const LOCKOUT_MS = 5 * 60 * 1000 // 5 minutes

type Bucket = { count: number; lockedUntil: number }

const attempts = new Map<string, Bucket>()

function now() {
  return Date.now()
}

/** Returns true if this key (e.g. an IP address) is currently locked out. */
export function isLockedOut(key: string): boolean {
  const bucket = attempts.get(key)
  if (!bucket) return false
  if (bucket.lockedUntil && bucket.lockedUntil > now()) return true
  return false
}

/** Records a failed attempt; locks the key out once it crosses the threshold. */
export function recordFailure(key: string): void {
  const bucket = attempts.get(key) ?? { count: 0, lockedUntil: 0 }
  bucket.count += 1
  if (bucket.count >= MAX_ATTEMPTS) {
    bucket.lockedUntil = now() + LOCKOUT_MS
    bucket.count = 0
  }
  attempts.set(key, bucket)
}

/** Clears failure history for a key (call on successful login). */
export function recordSuccess(key: string): void {
  attempts.delete(key)
}

export function msUntilUnlocked(key: string): number {
  const bucket = attempts.get(key)
  if (!bucket || !bucket.lockedUntil) return 0
  return Math.max(0, bucket.lockedUntil - now())
}
