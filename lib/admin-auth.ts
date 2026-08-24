// Server-only admin authentication helpers.
//
// IMPORTANT: this module must never be imported from a Client Component —
// it reads the admin password directly from the environment and would end
// up bundled into client JS if it were. All callers in this project are
// Route Handlers, Server Components, or middleware.

export const ADMIN_SESSION_COOKIE = 'admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7 // 7 days

/**
 * The admin login password.
 *
 * Defaults to "Teddy123" so the admin panel works out of the box, but the
 * site owner should set a real `ADMIN_PASSWORD` environment variable in
 * the Vercel project settings before relying on this in production —
 * the default is a well-known placeholder and offers no real protection.
 */
function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'Teddy123'
}

/**
 * Secret used to sign session tokens. Derived from the admin password (plus
 * a fixed pepper) when a dedicated secret isn't provided, so sessions stay
 * valid as long as the password doesn't change. For stronger isolation the
 * owner can optionally set `ADMIN_SESSION_SECRET` in Vercel.
 */
function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || `hisedge-admin::${getAdminPassword()}`
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

async function hmacSign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(getSessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload))
  return toHex(signature)
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return mismatch === 0
}

/** Constant-time-ish check of a submitted password against the configured one. */
export function verifyPassword(candidate: string): boolean {
  const expected = getAdminPassword()
  if (typeof candidate !== 'string' || candidate.length === 0) return false
  return timingSafeEqual(candidate, expected)
}

/** Creates a signed session token string: `${expiresAt}.${signatureHex}`. */
export async function createSessionToken(): Promise<{ token: string; maxAge: number }> {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000
  const payload = String(expiresAt)
  const signature = await hmacSign(payload)
  return { token: `${payload}.${signature}`, maxAge: SESSION_TTL_SECONDS }
}

/** Verifies a session token string, returning true only if it's well-formed, unexpired, and correctly signed. */
export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [payload, signature] = parts
  const expiresAt = Number(payload)
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false
  const expectedSignature = await hmacSign(payload)
  return timingSafeEqual(signature, expectedSignature)
}
