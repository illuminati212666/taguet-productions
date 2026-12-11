import { createHmac, timingSafeEqual } from 'crypto'

export function panelUser() {
  return process.env.PANEL_USER || ''
}

export function panelPassword() {
  return process.env.PANEL_PASSWORD || ''
}

export function panelConfigured() {
  return Boolean(panelUser() && panelPassword())
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ba.length !== bb.length) return false
  return timingSafeEqual(ba, bb)
}

export function verifyCredentials(user: string, password: string) {
  if (!panelConfigured()) return false
  return safeEqual(user, panelUser()) && safeEqual(password, panelPassword())
}

export function signSession(user: string) {
  return createHmac('sha256', panelPassword()).update(user).digest('hex')
}

export function verifySessionCookie(value: string | undefined) {
  if (!value || !panelConfigured()) return false
  return safeEqual(value, signSession(panelUser()))
}

export function verifyBasicAuth(authHeader: string | null | undefined) {
  if (!authHeader || !authHeader.startsWith('Basic ')) return false
  try {
    const decoded = Buffer.from(authHeader.slice(6), 'base64').toString('utf8')
    const idx = decoded.indexOf(':')
    if (idx < 0) return false
    return verifyCredentials(decoded.slice(0, idx), decoded.slice(idx + 1))
  } catch {
    return false
  }
}
