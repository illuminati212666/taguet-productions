import { cookies } from 'next/headers'
import { verifySessionCookie, panelConfigured, panelUser } from '@/lib/panelAuth'
import { getVisitStats } from '@/lib/visits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Panel — Taguet Productions', robots: 'noindex, nofollow' }

export default function PanelPage({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  const authed = verifySessionCookie(cookies().get('panel_session')?.value)

  if (!panelConfigured()) {
    return (
      <main style={box}>
        <h1 style={h1}>Panel — Taguet Productions</h1>
        <p style={muted}>
          Le panel n’est pas encore configuré : les variables <code>PANEL_USER</code> et{' '}
          <code>PANEL_PASSWORD</code> doivent être définies dans Vercel (Settings → Environment
          Variables), puis redéployer.
        </p>
        <p style={muted}>
          Site public : <a href="/">https://taguet-productions.vercel.app</a>
        </p>
      </main>
    )
  }

  if (!authed) {
    return (
      <main style={box}>
        <p style={eyebrow}>Accès client protégé</p>
        <h1 style={h1}>Panel — Taguet Productions</h1>
        <p style={muted}>Entrez l’identifiant et le mot de passe fournis pour voir les visites en direct.</p>
        <form method="post" action="/api/panel-login" style={form}>
          <label style={label}>
            Identifiant
            <input name="user" type="text" autoComplete="username" required style={input} placeholder="taguetproduction" />
          </label>
          <label style={label}>
            Mot de passe
            <input name="password" type="password" autoComplete="current-password" required style={input} placeholder="••••••••" />
          </label>
          {searchParams.error ? <p style={err}>Identifiant ou mot de passe incorrect.</p> : null}
          <button type="submit" style={button}>Entrer dans le panel</button>
        </form>
        <p style={muted}>
          Panel Vercel officiel (compte requis) :{' '}
          <a href="https://vercel.com/casawirwina0-6737/taguet-productions/analytics?environment=all">vercel.com/analytics</a>
        </p>
      </main>
    )
  }

  const stats = getVisitStats()

  return (
    <main style={wrap}>
      <header style={head}>
        <div>
          <p style={eyebrow}>Panel client · {panelUser()}</p>
          <h1 style={h1Light}>Visites du site en direct</h1>
          <p style={subLight}>https://taguet-productions.vercel.app — actualise la page pour rafraîchir.</p>
        </div>
        <form method="post" action="/api/panel-logout">
          <button type="submit" style={logoutBtn}>Se déconnecter</button>
        </form>
      </header>

      <section style={cards}>
        <div style={card}>
          <span style={cardNum}>{stats.total}</span>
          <span style={cardLab}>Visites enregistrées (cette instance)</span>
        </div>
        <div style={card}>
          <span style={cardNum}>{stats.today}</span>
          <span style={cardLab}>Aujourd’hui</span>
        </div>
        <div style={card}>
          <span style={cardNum}>{stats.uniqueIps}</span>
          <span style={cardLab}>Adresses IP uniques</span>
        </div>
      </section>

      <section style={cols}>
        <div style={panelBox}>
          <h2 style={h2}>Pays les plus fréquents</h2>
          {stats.countries.length ? (
            <ul style={list}>
              {stats.countries.slice(0, 10).map((c) => (
                <li key={c.key} style={li}><span>{c.key}</span><b>{c.count}</b></li>
              ))}
            </ul>
          ) : (
            <p style={mutedDark}>Aucune visite pour le moment.</p>
          )}
        </div>
        <div style={panelBox}>
          <h2 style={h2}>Pages les plus vues</h2>
          {stats.pages.length ? (
            <ul style={list}>
              {stats.pages.slice(0, 10).map((p) => (
                <li key={p.key} style={li}><span>{p.key}</span><b>{p.count}</b></li>
              ))}
            </ul>
          ) : (
            <p style={mutedDark}>Aucune page pour le moment.</p>
          )}
        </div>
      </section>

      <section style={panelBox}>
        <h2 style={h2}>Dernières visites</h2>
        {stats.recent.length ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Heure</th><th style={th}>Page</th><th style={th}>Pays / Ville</th>
                  <th style={th}>IP</th><th style={th}>Appareil</th><th style={th}>Navigateur</th>
                  <th style={th}>Langue</th><th style={th}>Écran</th><th style={th}>Fuseau</th><th style={th}>Provenance</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent.map((v) => (
                  <tr key={v.id}>
                    <td style={td}>{new Date(v.ts).toLocaleString('fr-FR')}</td>
                    <td style={td}>{v.path}</td>
                    <td style={td}>{v.country} · {v.city}</td>
                    <td style={td}>{v.ip}</td>
                    <td style={td}>{v.device} / {v.os}</td>
                    <td style={td}>{v.browser}</td>
                    <td style={td}>{v.lang}</td>
                    <td style={td}>{v.screen}</td>
                    <td style={td}>{v.tz}</td>
                    <td style={td}>{v.referer || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={mutedDark}>
            Aucune visite enregistrée pour le moment sur cette instance. Les nouvelles visites
            apparaîtront ici (instabilité possible entre instances serverless : Vercel Analytics
            reste la source officielle complète).
          </p>
        )}
      </section>

      <p style={mutedDark}>
        Statistiques officielles complètes (compte Vercel requis) :{' '}
        <a href="https://vercel.com/casawirwina0-6737/taguet-productions/analytics?environment=all">
          vercel.com/casawirwina0-6737/taguet-productions/analytics
        </a>
      </p>
    </main>
  )
}

// --- styles (inline, aucune dépendance) ---
const box: React.CSSProperties = { maxWidth: 520, margin: '48px auto', padding: '0 20px', fontFamily: 'system-ui, Arial, sans-serif', color: '#171321' }
const wrap: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: '32px 20px 64px', fontFamily: 'system-ui, Arial, sans-serif', color: '#171321' }
const head: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', background: '#07061a', color: '#fff', borderRadius: 18, padding: '22px 24px' }
const eyebrow: React.CSSProperties = { margin: '0 0 8px', fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', color: '#8a7dff', fontWeight: 700 }
const h1: React.CSSProperties = { margin: '0 0 10px', fontSize: 32 }
const h1Light: React.CSSProperties = { margin: '0 0 8px', fontSize: 30, color: '#fff' }
const h2: React.CSSProperties = { margin: '0 0 14px', fontSize: 18 }
const muted: React.CSSProperties = { color: '#5c5570', lineHeight: 1.6 }
const mutedDark: React.CSSProperties = { color: '#5c5570', lineHeight: 1.6 }
const subLight: React.CSSProperties = { margin: 0, color: '#c9c4e8' }
const form: React.CSSProperties = { display: 'grid', gap: 14, marginTop: 18 }
const label: React.CSSProperties = { display: 'grid', gap: 6, fontWeight: 600, fontSize: 14 }
const input: React.CSSProperties = { padding: '12px 14px', borderRadius: 12, border: '1px solid #cfc8e8', fontSize: 16 }
const button: React.CSSProperties = { padding: '13px 18px', borderRadius: 12, border: 0, background: '#6d5bff', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 16 }
const logoutBtn: React.CSSProperties = { padding: '10px 14px', borderRadius: 10, border: '1px solid #4a4570', background: 'transparent', color: '#fff', cursor: 'pointer' }
const err: React.CSSProperties = { margin: 0, color: '#b42318', fontWeight: 600 }
const cards: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, margin: '18px 0' }
const card: React.CSSProperties = { background: '#f3f1ff', border: '1px solid #ddd6ff', borderRadius: 16, padding: 18, display: 'grid', gap: 4 }
const cardNum: React.CSSProperties = { fontSize: 34, fontWeight: 800 }
const cardLab: React.CSSProperties = { color: '#5c5570', fontSize: 13 }
const cols: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14, marginBottom: 14 }
const panelBox: React.CSSProperties = { background: '#fff', border: '1px solid #e4def5', borderRadius: 16, padding: 18, marginBottom: 14 }
const list: React.CSSProperties = { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }
const li: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid #f0edfa', paddingBottom: 8 }
const table: React.CSSProperties = { borderCollapse: 'collapse', width: '100%', fontSize: 13 }
const th: React.CSSProperties = { textAlign: 'left', padding: '8px', borderBottom: '2px solid #e4def5', whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '8px', borderBottom: '1px solid #f0edfa', verticalAlign: 'top' }
