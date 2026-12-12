import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySessionCookie, verifyBasicAuth, panelConfigured } from '@/lib/panelAuth'
import { getVisitStatsAsync } from '@/lib/visits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  if (!panelConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Panel non configuré (variables PANEL_USER / PANEL_PASSWORD manquantes).' },
      { status: 503 },
    )
  }
  const cookie = cookies().get('panel_session')?.value
  if (!verifySessionCookie(cookie) && !verifyBasicAuth(req.headers.get('authorization'))) {
    return NextResponse.json({ ok: false, error: 'Non autorisé' }, { status: 401 })
  }
  const stats = await getVisitStatsAsync()
  return NextResponse.json({ ok: true, stats })
}
