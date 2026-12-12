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

const MAX_ITEMS = 500
const CACHE_TTL_MS = 5000
const GIST_FILE = 'visits.json'

type Store = { seq: number; items: VisitEntry[]; loadedAt: number; source: 'memory' | 'gist' }

const g = globalThis as unknown as { __taguetVisits?: Store }

function memStore(): Store {
  if (!g.__taguetVisits) {
    g.__taguetVisits = { seq: 0, items: [], loadedAt: 0, source: 'memory' }
  }
  return g.__taguetVisits
}

function gistId(): string {
  return process.env.VISITS_GIST_ID || ''
}

function githubToken(): string {
  return process.env.VISITS_GITHUB_TOKEN || process.env.GITHUB_TOKEN || ''
}

export function gistEnabled(): boolean {
  return gistId().length > 0 && githubToken().length > 0
}

function ghHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${githubToken()}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'taguet-productions-panel',
  }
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

async function fetchGistItems(): Promise<VisitEntry[]> {
  const res = await fetch(`https://api.github.com/gists/${gistId()}`, {
    headers: ghHeaders(),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`gist fetch ${res.status}`)
  const data = (await res.json()) as {
    files?: Record<string, { content?: string; truncated?: boolean; raw_url?: string }>
  }
  const file = data?.files?.[GIST_FILE]
  let content = file?.content || ''
  if (file?.truncated && file.raw_url) {
    const raw = await fetch(file.raw_url, { headers: ghHeaders(), cache: 'no-store' })
    if (raw.ok) content = await raw.text()
  }
  if (!content) return []
  const parsed = JSON.parse(content) as { items?: VisitEntry[] }
  return Array.isArray(parsed?.items) ? parsed.items : []
}

async function saveGistItems(items: VisitEntry[]): Promise<void> {
  const res = await fetch(`https://api.github.com/gists/${gistId()}`, {
    method: 'PATCH',
    headers: { ...ghHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      files: {
        [GIST_FILE]: {
          content: JSON.stringify({ items, updatedAt: new Date().toISOString() }),
        },
      },
    }),
  })
  if (!res.ok) throw new Error(`gist save ${res.status}`)
}

async function loadItems(force = false): Promise<VisitEntry[]> {
  const st = memStore()
  if (!gistEnabled()) return st.items
  if (!force && st.loadedAt && Date.now() - st.loadedAt < CACHE_TTL_MS) return st.items
  try {
    const items = await fetchGistItems()
    st.items = items
    st.seq = items.reduce((m, v) => Math.max(m, v.id || 0), 0)
    st.source = 'gist'
  } catch {
    // Fallback mémoire si le stockage distant est indisponible
  }
  st.loadedAt = Date.now()
  return st.items
}

async function saveItems(items: VisitEntry[]): Promise<boolean> {
  if (!gistEnabled()) return false
  await saveGistItems(items)
  const st = memStore()
  st.loadedAt = Date.now()
  st.source = 'gist'
  return true
}

export async function recordVisitAsync(input: Omit<VisitEntry, 'id'>) {
  const items = await loadItems(true)
  const st = memStore()
  const entry: VisitEntry = { ...input, id: ++st.seq }
  const next = [...items, entry].slice(-MAX_ITEMS)
  st.items = next
  try {
    await saveItems(next)
  } catch {
    // ne jamais casser la visite pour le stockage
  }
  return entry
}

/** Compat synchrone : mémoire locale uniquement (tests/dev). */
export function recordVisit(input: Omit<VisitEntry, 'id'>) {
  const st = memStore()
  const entry: VisitEntry = { ...input, id: ++st.seq }
  st.items.push(entry)
  if (st.items.length > MAX_ITEMS) st.items.splice(0, st.items.length - MAX_ITEMS)
  return entry
}

function computeStats(items: VisitEntry[]) {
  const now = new Date()
  const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
  let today = 0
  let last7 = 0
  const ips = new Set<string>()
  const countries = new Map<string, number>()
  const cities = new Map<string, number>()
  const pages = new Map<string, number>()
  for (const v of items) {
    const d = new Date(v.ts)
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
    if (key === todayKey) today++
    if (v.ts >= weekAgo) last7++
    if (v.ip && v.ip !== 'unknown') ips.add(v.ip)
    const cc = v.country || '—'
    countries.set(cc, (countries.get(cc) || 0) + 1)
    const cityKey = v.city && v.city !== '—' ? `${v.city} (${cc})` : cc
    cities.set(cityKey, (cities.get(cityKey) || 0) + 1)
    pages.set(v.path || '/', (pages.get(v.path || '/') || 0) + 1)
  }
  const toList = (m: Map<string, number>) =>
    Array.from(m.entries())
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count)
  return {
    total: items.length,
    today,
    last7,
    uniqueIps: ips.size,
    countries: toList(countries),
    cities: toList(cities),
    pages: toList(pages),
    recent: [...items].reverse().slice(0, 100),
  }
}

export async function getVisitStatsAsync() {
  const items = await loadItems()
  return computeStats(items)
}

export function getVisitStats() {
  return computeStats(memStore().items)
}
