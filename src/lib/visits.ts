export type VisitEntry = {
  id: number
  ts: number
  path: string
  referer: string
  country: string
  city: string
  ip: string
  lang: string
  ua: string
  browser: string
  os: string
  device: string
  screen: string
  tz: string
}

type Store = { seq: number; items: VisitEntry[] }

const globalForVisits = globalThis as unknown as { __taguetVisits?: Store }

function store(): Store {
  if (!globalForVisits.__taguetVisits) {
    globalForVisits.__taguetVisits = { seq: 0, items: [] }
  }
  return globalForVisits.__taguetVisits
}

export function parseUserAgent(ua: string) {
  const s = ua || ''
  let browser = 'Inconnu'
  if (/Edg\//.test(s)) browser = 'Edge'
  else if (/OPR\/|Opera/.test(s)) browser = 'Opera'
  else if (/Chrome\//.test(s) && !/Chromium/.test(s)) browser = 'Chrome'
  else if (/Firefox\//.test(s)) browser = 'Firefox'
  else if (/Safari\//.test(s)) browser = 'Safari'

  let os = 'Inconnu'
  if (/Windows/.test(s)) os = 'Windows'
  else if (/Android/.test(s)) os = 'Android'
  else if (/iPhone|iPad|iPod/.test(s)) os = 'iOS'
  else if (/Mac OS X|Macintosh/.test(s)) os = 'macOS'
  else if (/Linux/.test(s)) os = 'Linux'

  let device = 'Ordinateur'
  if (/Mobi|Android.*Mobile|iPhone/.test(s)) device = 'Mobile'
  else if (/iPad|Tablet/.test(s)) device = 'Tablette'

  return { browser, os, device }
}

export function recordVisit(input: Omit<VisitEntry, 'id'>) {
  const st = store()
  const entry: VisitEntry = { ...input, id: ++st.seq }
  st.items.push(entry)
  if (st.items.length > 500) st.items.splice(0, st.items.length - 500)
  return entry
}

export function getVisitStats() {
  const st = store()
  const now = new Date()
  const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`
  let today = 0
  const ips = new Set<string>()
  const countries = new Map<string, number>()
  const pages = new Map<string, number>()
  for (const v of st.items) {
    const d = new Date(v.ts)
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
    if (key === todayKey) today++
    if (v.ip && v.ip !== 'unknown') ips.add(v.ip)
    countries.set(v.country || '-', (countries.get(v.country || '-') || 0) + 1)
    pages.set(v.path || '/', (pages.get(v.path || '/') || 0) + 1)
  }
  const toList = (m: Map<string, number>) =>
    Array.from(m.entries())
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count)
  return {
    total: st.items.length,
    today,
    uniqueIps: ips.size,
    countries: toList(countries),
    pages: toList(pages),
    recent: [...st.items].reverse().slice(0, 100),
  }
}
