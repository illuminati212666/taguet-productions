import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  cookies().delete('panel_session')
  return NextResponse.redirect(new URL('/panel', req.url), 303)
}
