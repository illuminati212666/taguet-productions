'use client'

import { useEffect } from 'react'

export default function VisitTracker() {
  useEffect(() => {
    try {
      const payload = {
        path: window.location.pathname + window.location.search,
        referer: document.referrer || '',
        ua: navigator.userAgent,
        lang: navigator.language || '',
        screen: `${window.screen.width}x${window.screen.height}`,
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
      }
      fetch('/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {})
    } catch {}
  }, [])
  return null
}
