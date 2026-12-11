import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyCredentials, signSession, panelConfigured, panelUser } from '@/lib/panelAuth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!panelConfigured()) {
    return NextResponse.json({ ok: false, error: 'Panel non configuré.' }, { status: 503 })
  }
  const form = await req.formData().catch(() => null)
  const user = String(form?.get('user') || '')
  const password = String(form?.get('password') || '')
  if (!verifyCredentials(user, password)) {
    const url = new URL('/panel?error=1', req.url)
    return NextResponse.redirect(url, 303)
  }
  cookies().set('panel_session', signSession(panelUser()), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
  return NextResponse.redirect(new URL('/panel', req.url), 303)
}
