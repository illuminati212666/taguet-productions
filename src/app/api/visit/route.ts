import { NextResponse } from 'next/server'
import { recordVisitAsync, parseUserAgent } from '@/lib/visits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function oneHeader(req: Request, name: string) {
  const v = req.headers.get(name)
  return v ? v.split(',')[0].trim() : ''
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, unknown>))
    const url = new URL(req.url)
    const headers = req.headers
    const ua = String(body.ua || headers.get('user-agent') || '')
    const parsed = parseUserAgent(ua)
    const xff = oneHeader(req, 'x-forwarded-for')
    const realIp = oneHeader(req, 'x-real-ip')
    await recordVisitAsync({
      ts: Date.now(),
      path: String(body.path || url.searchParams.get('path') || '/').slice(0, 300),
      referer: String(body.referer || headers.get('referer') || '').slice(0, 300),
      country: oneHeader(req, 'x-vercel-ip-country') || '—',
      city: oneHeader(req, 'x-vercel-ip-city') || '—',
      ip: xff || realIp || 'unknown',
      lang: String(body.lang || headers.get('accept-language') || '').slice(0, 40),
      ua: ua.slice(0, 300),
      browser: parsed.browser,
      os: parsed.os,
      device: parsed.device,
      screen: String(body.screen || '').slice(0, 40),
      tz: String(body.tz || '').slice(0, 60),
    })
  } catch {
    // ne jamais casser la page visiteur pour le tracking
  }
  return NextResponse.json({ ok: true })
}
