import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_SESSION_COOKIE, createSessionToken, verifyPassword } from '@/lib/admin-auth'
import { isLockedOut, msUntilUnlocked, recordFailure, recordSuccess } from '@/lib/rate-limit'

export const runtime = 'nodejs'

function getClientKey(request: NextRequest): string {
  // Best-effort client identifier for rate limiting. Not spoof-proof, but
  // enough to slow down naive automated brute-forcing on a small site.
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}

export async function POST(request: NextRequest) {
  const clientKey = getClientKey(request)

  if (isLockedOut(clientKey)) {
    const waitSeconds = Math.ceil(msUntilUnlocked(clientKey) / 1000)
    return NextResponse.json(
      { error: `Too many attempts. Try again in about ${waitSeconds} seconds.` },
      { status: 429 },
    )
  }

  let password: unknown
  try {
    const body = await request.json()
    password = body?.password
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (typeof password !== 'string' || !verifyPassword(password)) {
    recordFailure(clientKey)
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 })
  }

  recordSuccess(clientKey)

  const { token, maxAge } = await createSessionToken()
  const response = NextResponse.json({ ok: true })
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge,
  })
  return response
}
