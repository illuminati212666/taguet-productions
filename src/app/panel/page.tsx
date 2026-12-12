import { cookies } from 'next/headers'
import { verifySessionCookie, panelConfigured, panelUser } from '@/lib/panelAuth'
import { getVisitStatsAsync } from '@/lib/visits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Panel — Taguet Productions', robots: 'noindex, nofollow' }

const BG: React.CSSProperties = {
  minHeight: '100vh',
  background:
    'radial-gradient(900px 500px at 15% -10%, rgba(255,79,216,0.22), transparent 60%), radial-gradient(900px 600px at 110% 0%, rgba(43,181,255,0.20), transparent 60%), linear-gradient(180deg, #0e0b2b 0%, #07061a 60%)',
  color: '#f4f1ff',
  fontFamily: "'Outfit', system-ui, sans-serif",
  padding: '56px 20px 80px',
}
const WRAP: React.CSSProperties = { maxWidth: 1120, margin: '0 auto' }
const EYEBROW: React.CSSProperties = {
  letterSpacing: '0.22em',
  fontSize: 12,
  fontWeight: 600,
  color: '#ff4fd8',
  margin: '0 0 10px',
  textTransform: 'uppercase',
}
const H1: React.CSSProperties = {
  fontFamily: "'Syne', sans-serif",
  fontSize: 'clamp(30px, 5vw, 52px)',
  lineHeight: 1.05,
  margin: '0 0 12px',
}
const GRAD_TEXT: React.CSSProperties = {
  background: 'linear-gradient(90deg, #ff4fd8, #2bb5ff)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}
const MUTED: React.CSSProperties = { color: '#b4aed6', fontSize: 15, margin: '0 0 18px' }
const CARD: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 20,
  padding: '22px 20px',
  boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
}
const NUM: React.CSSProperties = {
  display: 'block',
  fontFamily: "'Syne', sans-serif",
  fontSize: 40,
  lineHeight: 1,
  margin: '0 0 8px',
}
const LAB: React.CSSProperties = { color: '#b4aed6', fontSize: 13, letterSpacing: '0.04em' }
const H2: React.CSSProperties = {
  fontFamily: "'Syne', sans-serif",
  fontSize: 17,
  margin: '0 0 16px',
}
const INPUT: React.CSSProperties = {
  width: '100%',
  padding: '13px 15px',
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.16)',
  background: 'rgba(255,255,255,0.05)',
  color: '#f4f1ff',
  fontSize: 15,
  boxSizing: 'border-box',
}
const BTN: React.CSSProperties = {
  padding: '13px 22px',
  borderRadius: 999,
  border: 'none',
  background: 'linear-gradient(90deg, #ff4fd8, #2bb5ff)',
  color: '#fff',
  fontWeight: 700,
  fontSize: 15,
  cursor: 'pointer',
  width: '100%',
}
const ERR: React.CSSProperties = {
  color: '#ff8fa3',
  background: 'rgba(255,79,112,0.12)',
  border: '1px solid rgba(255,79,112,0.35)',
  borderRadius: 10,
  padding: '10px 12px',
  fontSize: 14,
  margin: 0,
}

function countList(items: { key: string; count: number }[]) {
  if (!items.length) return <p style={LAB}>Aucune donnée pour le moment.</p>
  const max = Math.max(...items.map((i) => i.count), 1)
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {items.slice(0, 8).map((it) => (
        <div key={it.key}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 5 }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: 10 }}>{it.key}</span>
            <b>{it.count}</b>
          </div>
          <div style={{ height: 7, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${Math.max(4, Math.round((it.count / max) * 100))}%`,
                background: 'linear-gradient(90deg, #ff4fd8, #2bb5ff)',
                borderRadius: 99,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function fmtDate(ts: number) {
  try {
    return new Date(ts).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return new Date(ts).toISOString()
  }
}

export default async function PanelPage({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  const authed = verifySessionCookie(cookies().get('panel_session')?.value)

  if (!panelConfigured()) {
    return (
      <main style={BG}>
        <div style={WRAP}>
          <p style={EYEBROW}>Taguet Productions</p>
          <h1 style={H1}>Panel <span style={GRAD_TEXT}>client</span></h1>
          <p style={MUTED}>
            Le panel n’est pas encore configuré : les variables <code>PANEL_USER</code> et{' '}
            <code>PANEL_PASSWORD</code> doivent être définies dans Vercel (Settings → Environment
            Variables), puis redéployer.
          </p>
          <p style={MUTED}>
            Site public : <a href="/" style={{ color: '#2bb5ff' }}>https://taguet-productions.vercel.app</a>
          </p>
        </div>
      </main>
    )
  }

  if (!authed) {
    return (
      <main style={BG}>
        <div style={{ ...WRAP, maxWidth: 460 }}>
          <p style={EYEBROW}>Accès client protégé</p>
          <h1 style={H1}>Panel <span style={GRAD_TEXT}>Taguet</span></h1>
          <p style={MUTED}>Entrez l’identifiant et le mot de passe fournis pour voir les visites en direct.</p>
          <form
            method="post"
            action="/api/panel-login"
            style={{ display: 'grid', gap: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, padding: 24 }}
          >
            <label style={{ display: 'grid', gap: 6, fontSize: 14, color: '#b4aed6' }}>
              Identifiant
              <input name="user" type="text" autoComplete="username" required style={INPUT} placeholder="taguetproduction" />
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 14, color: '#b4aed6' }}>
              Mot de passe
              <input name="password" type="password" autoComplete="current-password" required style={INPUT} placeholder="••••••••" />
            </label>
            {searchParams.error ? <p style={ERR}>Identifiant ou mot de passe incorrect.</p> : null}
            <button type="submit" style={BTN}>Entrer dans le panel</button>
          </form>
          <p style={{ ...MUTED, marginTop: 18, fontSize: 13 }}>
            Panel Vercel officiel (compte requis) :{' '}
            <a href="https://vercel.com/casawirwina0-6737/taguet-productions/analytics?environment=all" style={{ color: '#2bb5ff' }}>
              vercel.com/analytics
            </a>
          </p>
        </div>
      </main>
    )
  }

  const stats = await getVisitStatsAsync()

  return (
    <main style={BG}>
      <div style={WRAP}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 28 }}>
          <div>
            <p style={EYEBROW}>Panel client · {panelUser()}</p>
            <h1 style={H1}>Visites du site <span style={GRAD_TEXT}>en direct</span></h1>
            <p style={MUTED}>https://taguet-productions.vercel.app — actualise la page pour rafraîchir.</p>
          </div>
          <form method="post" action="/api/panel-logout">
            <button
              type="submit"
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.05)',
                color: '#f4f1ff',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Se déconnecter
            </button>
          </form>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginBottom: 14 }}>
          <div style={CARD}>
            <span style={{ ...NUM, ...GRAD_TEXT }}>{stats.total}</span>
            <span style={LAB}>Visites enregistrées (stockage persistant)</span>
          </div>
          <div style={CARD}>
            <span style={NUM}>{stats.today}</span>
            <span style={LAB}>Aujourd’hui</span>
          </div>
          <div style={CARD}>
            <span style={NUM}>{stats.last7}</span>
            <span style={LAB}>7 derniers jours</span>
          </div>
          <div style={CARD}>
            <span style={NUM}>{stats.uniqueIps}</span>
            <span style={LAB}>Adresses IP uniques</span>
          </div>
        </section>

        {stats.total === 0 ? (
          <p style={{ ...CARD, color: '#b4aed6', fontSize: 15 }}>
            Aucune visite enregistrée pour le moment. Dès qu’un visiteur ouvre le site, sa visite
            apparaîtra ici (IP, pays, ville, appareil, navigateur…).
          </p>
        ) : null}

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14, marginBottom: 14 }}>
          <div style={CARD}>
            <h2 style={H2}>Pays les plus fréquents</h2>
            {countList(stats.countries)}
          </div>
          <div style={CARD}>
            <h2 style={H2}>Villes les plus fréquentes</h2>
            {countList(stats.cities)}
          </div>
          <div style={CARD}>
            <h2 style={H2}>Pages les plus vues</h2>
            {countList(stats.pages)}
          </div>
        </section>

        <section style={CARD}>
          <h2 style={H2}>Visites récentes</h2>
          {stats.recent.length ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13, minWidth: 980 }}>
                <thead>
                  <tr style={{ color: '#b4aed6', textAlign: 'left' }}>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Heure</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Page</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Pays / Ville</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>IP</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Appareil</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Navigateur</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Langue</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Écran</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Fuseau</th>
                    <th style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.14)', whiteSpace: 'nowrap' }}>Provenance</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recent.map((v) => (
                    <tr key={v.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{fmtDate(v.ts)}</td>
                      <td style={{ padding: '9px 10px' }}>{v.path}</td>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{v.country} · {v.city}</td>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{v.ip}</td>
                      <td style={{ padding: '9px 10px' }}>{v.device} · {v.os}</td>
                      <td style={{ padding: '9px 10px' }}>{v.browser}</td>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{v.lang}</td>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{v.screen}</td>
                      <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>{v.tz}</td>
                      <td style={{ padding: '9px 10px', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.referer || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={LAB}>Aucune visite pour le moment.</p>
          )}
        </section>

        <p style={{ ...MUTED, marginTop: 16, fontSize: 13 }}>
          Données conservées de façon persistante (500 dernières visites). Les en-têtes IP/pays/ville
          proviennent de Vercel.
        </p>
      </div>
    </main>
  )
}
