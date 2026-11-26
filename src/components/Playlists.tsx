'use client'

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Loader2, Music } from 'lucide-react'
import { cn } from '@/lib/utils'
import StripeCheckoutButton from './StripeCheckout'

interface Playlist {
  id: string
  title: string
  fullTitle: string
  duration: string
  audioFile: string
  gradient: { from: string; to: string }
  artworkType: 'circles' | 'bars' | 'large-circle' | 'lines' | 'grid'
  artworkColors?: { primary: string; secondary?: string }
}

const playlists: Playlist[] = [
  {
    id: 'news',
    title: 'Taguet News',
    fullTitle: 'Taguet News',
    duration: '4 min 18',
    audioFile: '/audio/apercu-news.mp3',
    gradient: { from: '#ff4fd8', to: '#2bb5ff' },
    artworkType: 'circles',
  },
  {
    id: 'fadak',
    title: 'Projet Fadak',
    fullTitle: 'Projet Fadak',
    duration: '3 min 14',
    audioFile: '/audio/apercu-fadak.mp3',
    gradient: { from: '#8a3cff', to: '#ff4fd8' },
    artworkType: 'bars',
  },
  {
    id: 'nour',
    title: 'Projet Nour',
    fullTitle: 'Projet Nour',
    duration: '3 min 18',
    audioFile: '/audio/apercu-nour.mp3',
    gradient: { from: '#2bb5ff', to: '#00e5b0' },
    artworkType: 'large-circle',
  },
  {
    id: 'remix',
    title: 'Remix Taguet 3',
    fullTitle: 'Remix Taguet 3',
    duration: '6 min 50',
    audioFile: '/audio/apercu-remix.mp3',
    gradient: { from: '#ff7a3c', to: '#ff4fd8' },
    artworkType: 'lines',
  },
  {
    id: 'louz',
    title: 'Louz',
    fullTitle: 'Louz',
    duration: '5 min 07',
    audioFile: '/audio/apercu-louz.mp3',
    gradient: { from: '#b14cff', to: '#2bb5ff' },
    artworkType: 'grid',
  },
  {
    id: 'zgori',
    title: 'Zgori 3',
    fullTitle: 'Zgori 3',
    duration: '6 min 18',
    audioFile: '/audio/apercu-zgori.mp3',
    gradient: { from: '#ff4f7b', to: '#ffb347' },
    artworkType: 'circles',
  },
  {
    id: 'chaih',
    title: 'Chaihhhh',
    fullTitle: 'Chaihhhh',
    duration: '3 min 43',
    audioFile: '/audio/apercu-chaih.mp3',
    gradient: { from: '#00e5b0', to: '#8a3cff' },
    artworkType: 'bars',
  },
  {
    id: 'demon',
    title: 'Mix Demon 1',
    fullTitle: 'Mix Demon 1',
    duration: '7 min 44',
    audioFile: '/audio/apercu-demon.mp3',
    gradient: { from: '#ff4fd8', to: '#2bb5ff' },
    artworkType: 'large-circle',
  },
  {
    id: 'multi',
    title: 'Mixing Multi',
    fullTitle: 'Mixing Multi',
    duration: '2 min 09',
    audioFile: '/audio/apercu-multi.mp3',
    gradient: { from: '#8a3cff', to: '#ff4fd8' },
    artworkType: 'lines',
  },
  {
    id: 'youston',
    title: 'Série Youston 1',
    fullTitle: 'Série Youston 1',
    duration: '4 min 05',
    audioFile: '/audio/apercu-youston.mp3',
    gradient: { from: '#2bb5ff', to: '#00e5b0' },
    artworkType: 'grid',
  },
  {
    id: 'tags',
    title: 'Tags Waw',
    fullTitle: 'Tags Waw',
    duration: '1 min 28',
    audioFile: '/audio/apercu-tags.mp3',
    gradient: { from: '#ff7a3c', to: '#ff4fd8' },
    artworkType: 'circles',
  },
  {
    id: 'abcd',
    title: 'AB C D 2',
    fullTitle: 'AB C D 2',
    duration: '5 min 32',
    audioFile: '/audio/apercu-abcd.mp3',
    gradient: { from: '#b14cff', to: '#2bb5ff' },
    artworkType: 'bars',
  },
  {
    id: 'impo',
    title: 'Impo 2 Pak',
    fullTitle: 'Impo 2 Pak',
    duration: '5 min 10',
    audioFile: '/audio/apercu-impo.mp3',
    gradient: { from: '#ff4f7b', to: '#ffb347' },
    artworkType: 'large-circle',
  },
]

function PlaylistArtwork({ playlist, isPlaying, loading }: { playlist: Playlist; isPlaying: boolean; loading: boolean }) {
  const { gradient, artworkType, artworkColors } = playlist
  const primary = artworkColors?.primary || gradient.from
  const secondary = artworkColors?.secondary || gradient.to

  if (loading) {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
        <defs>
          <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={gradient.from} />
            <stop offset="1" stopColor={gradient.to} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="#08061c" />
        <rect width="400" height="300" fill={`url(#g-${playlist.id})`} opacity="0.3" />
        <circle cx="200" cy="150" r="20" fill="none" stroke={`url(#g-${playlist.id})`} strokeWidth="3" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="1s" repeatCount="indefinite" />
        </circle>
        <text x="200" y="160" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75" textAnchor="middle">TAGUET PRODUCTIONS</text>
        <text x="200" y="180" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="22" fill="#fff" textAnchor="middle">{playlist.fullTitle}</text>
      </svg>
    )
  }

  switch (artworkType) {
    case 'circles':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
          <defs>
            <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.from} />
              <stop offset="1" stopColor={gradient.to} />
            </linearGradient>
            <radialGradient id={`a-${playlist.id}`} cx=".25" cy=".15" r=".8">
              <stop offset="0" stopColor={primary} stopOpacity="0.45" />
              <stop offset="1" stopColor={primary} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`b-${playlist.id}`} cx=".9" cy=".9" r=".7">
              <stop offset="0" stopColor={secondary} stopOpacity="0.4" />
              <stop offset="1" stopColor={secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`d-${playlist.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08061c" stopOpacity="0" />
              <stop offset="1" stopColor="#08061c" stopOpacity="0.92" />
            </linearGradient>
            <filter id={`f-${playlist.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="#08061c" />
          <rect width="400" height="300" fill={`url(#a-${playlist.id})`} />
          <rect width="400" height="300" fill={`url(#b-${playlist.id})`} />
          {[14, 24, 34, 44, 54, 64, 74, 84, 94, 104, 114, 124, 134, 144, 154].map((r, i) => (
            <circle
              key={i}
              cx="240"
              cy="123"
              r={r}
              fill="none"
              stroke={`url(#g-${playlist.id})`}
              strokeWidth="1.6"
              opacity={0.92 - i * 0.05}
            />
          ))}
          <rect y="170" width="400" height="130" fill={`url(#d-${playlist.id})`} />
          <text x="20" y="34" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75">TAGUET PRODUCTIONS</text>
          <text x="20" y="268" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="30" fill="#fff">{playlist.fullTitle}</text>
        </svg>
      )

    case 'bars':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
          <defs>
            <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.from} />
              <stop offset="1" stopColor={gradient.to} />
            </linearGradient>
            <radialGradient id={`a-${playlist.id}`} cx=".25" cy=".15" r=".8">
              <stop offset="0" stopColor={primary} stopOpacity="0.45" />
              <stop offset="1" stopColor={primary} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`b-${playlist.id}`} cx=".9" cy=".9" r=".7">
              <stop offset="0" stopColor={secondary} stopOpacity="0.4" />
              <stop offset="1" stopColor={secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`d-${playlist.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08061c" stopOpacity="0" />
              <stop offset="1" stopColor="#08061c" stopOpacity="0.92" />
            </linearGradient>
            <filter id={`f-${playlist.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="#08061c" />
          <rect width="400" height="300" fill={`url(#a-${playlist.id})`} />
          <rect width="400" height="300" fill={`url(#b-${playlist.id})`} />
          {[22.0, 31.9, 41.8, 51.7, 61.6, 71.5, 81.4, 91.3, 101.2, 111.1, 121.0, 130.9, 140.8, 150.7, 160.6, 170.5, 180.4, 190.3, 200.2, 210.1, 220.0, 229.9, 239.8, 249.7, 259.6, 269.5, 279.4, 289.3, 299.2, 309.1, 319.0, 328.9, 338.8, 348.7, 358.6, 368.5, 378.4].map((x, i) => (
            <rect
              key={i}
              x={x}
              y={38.1 + (i % 10) * 15}
              width="6"
              height={183.7 - (i % 10) * 10}
              rx="3"
              fill={`url(#g-${playlist.id})`}
              opacity="0.92"
            />
          ))}
          <rect y="170" width="400" height="130" fill={`url(#d-${playlist.id})`} />
          <text x="20" y="34" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75">TAGUET PRODUCTIONS</text>
          <text x="20" y="268" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="30" fill="#fff">{playlist.fullTitle}</text>
        </svg>
      )

    case 'large-circle':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
          <defs>
            <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.from} />
              <stop offset="1" stopColor={gradient.to} />
            </linearGradient>
            <radialGradient id={`a-${playlist.id}`} cx=".25" cy=".15" r=".8">
              <stop offset="0" stopColor={primary} stopOpacity="0.45" />
              <stop offset="1" stopColor={primary} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`b-${playlist.id}`} cx=".9" cy=".9" r=".7">
              <stop offset="0" stopColor={secondary} stopOpacity="0.4" />
              <stop offset="1" stopColor={secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`d-${playlist.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08061c" stopOpacity="0" />
              <stop offset="1" stopColor="#08061c" stopOpacity="0.92" />
            </linearGradient>
            <filter id={`f-${playlist.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="#08061c" />
          <rect width="400" height="300" fill={`url(#a-${playlist.id})`} />
          <rect width="400" height="300" fill={`url(#b-${playlist.id})`} />
          <circle cx="260" cy="130" r="112" fill={`url(#g-${playlist.id})`} opacity="0.35" filter={`url(#f-${playlist.id})`} />
          <circle cx="260" cy="130" r="104" fill="#0b0a1e" stroke="#fff" strokeOpacity="0.12" />
          {[36, 43, 50, 57, 64, 71, 78, 85, 92, 99].map((r, i) => (
            <circle key={i} cx="260" cy="130" r={r} fill="none" stroke="#fff" strokeOpacity="0.07" />
          ))}
          <circle cx="260" cy="130" r="32" fill={`url(#g-${playlist.id})`} />
          <circle cx="260" cy="130" r="4" fill="#08061c" />
          <rect y="170" width="400" height="130" fill={`url(#d-${playlist.id})`} />
          <text x="20" y="34" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75">TAGUET PRODUCTIONS</text>
          <text x="20" y="268" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="30" fill="#fff">{playlist.fullTitle}</text>
        </svg>
      )

    case 'lines':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
          <defs>
            <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.from} />
              <stop offset="1" stopColor={gradient.to} />
            </linearGradient>
            <radialGradient id={`a-${playlist.id}`} cx=".25" cy=".15" r=".8">
              <stop offset="0" stopColor={primary} stopOpacity="0.45" />
              <stop offset="1" stopColor={primary} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`b-${playlist.id}`} cx=".9" cy=".9" r=".7">
              <stop offset="0" stopColor={secondary} stopOpacity="0.4" />
              <stop offset="1" stopColor={secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`d-${playlist.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08061c" stopOpacity="0" />
              <stop offset="1" stopColor="#08061c" stopOpacity="0.92" />
            </linearGradient>
            <filter id={`f-${playlist.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="#08061c" />
          <rect width="400" height="300" fill={`url(#a-${playlist.id})`} />
          <rect width="400" height="300" fill={`url(#b-${playlist.id})`} />
          <g filter={`url(#f-${playlist.id})`} opacity="0.9">
            <line x1="218" y1="18" x2="126" y2="260" stroke={gradient.from} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="163" y2="260" stroke={gradient.to} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="111" y2="260" stroke={gradient.from} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="138" y2="260" stroke={gradient.to} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="113" y2="260" stroke={gradient.from} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="33" y2="260" stroke={gradient.to} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="94" y2="260" stroke={gradient.from} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="230" y2="260" stroke={gradient.to} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="-47" y2="260" stroke={gradient.from} strokeWidth="1.8" opacity="0.75" />
            <line x1="218" y1="18" x2="391" y2="260" stroke={gradient.to} strokeWidth="1.8" opacity="0.75" />
          </g>
          <circle cx="218" cy="18" r="6" fill="#fff" />
          <rect y="170" width="400" height="130" fill={`url(#d-${playlist.id})`} />
          <text x="20" y="34" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75">TAGUET PRODUCTIONS</text>
          <text x="20" y="268" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="25" fill="#fff">{playlist.fullTitle}</text>
        </svg>
      )

    case 'grid':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={`Pochette ${playlist.fullTitle}`}>
          <defs>
            <linearGradient id={`g-${playlist.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.from} />
              <stop offset="1" stopColor={gradient.to} />
            </linearGradient>
            <radialGradient id={`a-${playlist.id}`} cx=".25" cy=".15" r=".8">
              <stop offset="0" stopColor={primary} stopOpacity="0.45" />
              <stop offset="1" stopColor={primary} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`b-${playlist.id}`} cx=".9" cy=".9" r=".7">
              <stop offset="0" stopColor={secondary} stopOpacity="0.4" />
              <stop offset="1" stopColor={secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`d-${playlist.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08061c" stopOpacity="0" />
              <stop offset="1" stopColor="#08061c" stopOpacity="0.92" />
            </linearGradient>
            <filter id={`f-${playlist.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="#08061c" />
          <rect width="400" height="300" fill={`url(#a-${playlist.id})`} />
          <rect width="400" height="300" fill={`url(#b-${playlist.id})`} />
          <circle cx="200" cy="118" r="64" fill={`url(#g-${playlist.id})`} />
          {[2, 3, 4, 5, 6].map((h, i) => (
            <rect key={i} x="130" y={110 + i * 11} width="140" height={2 + i} fill="#08061c" />
          ))}
          <line x1="116" y1="172" x2="-395" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="128" y1="172" x2="-310" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="140" y1="172" x2="-225" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="152" y1="172" x2="-140" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="164" y1="172" x2="-55" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="176" y1="172" x2="30" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="188" y1="172" x2="115" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="200" y1="172" x2="200" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="212" y1="172" x2="285" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="224" y1="172" x2="370" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="236" y1="172" x2="455" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="248" y1="172" x2="540" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="260" y1="172" x2="625" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="272" y1="172" x2="710" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          <line x1="284" y1="172" x2="795" y2="300" stroke={gradient.from} strokeOpacity="0.55" />
          {[175.6, 186.4, 204.4, 229.6, 262.0, 301.6].map((y, i) => (
            <line key={i} x1="0" y1={y} x2="400" y2={y} stroke={gradient.to} strokeOpacity="0.5" />
          ))}
          <rect y="170" width="400" height="130" fill={`url(#d-${playlist.id})`} />
          <text x="20" y="34" fontFamily="Syne,Outfit,sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#fff" fillOpacity="0.75">TAGUET PRODUCTIONS</text>
          <text x="20" y="268" fontFamily="Syne,Outfit,sans-serif" fontWeight="800" fontSize="30" fill="#fff">{playlist.fullTitle}</text>
        </svg>
      )

    default:
      return null
  }
}

export default function Playlists() {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [volume, setVolume] = useState(0.7)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [loading, setLoading] = useState<string | null>(null)

  useEffect(() => {
    const handleTimeUpdate = () => {
      if (audioRef.current) {
        setProgress(audioRef.current.currentTime / audioRef.current.duration || 0)
      }
    }
    const handleLoadedMetadata = () => {
      if (audioRef.current) {
        setDuration(audioRef.current.duration)
      }
    }
    const handleEnded = () => {
      setPlayingId(null)
      setProgress(0)
    }
    const handleLoadStart = () => setLoading(playingId)
    const handleCanPlay = () => setLoading(null)

    if (audioRef.current) {
      audioRef.current.addEventListener('timeupdate', handleTimeUpdate)
      audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata)
      audioRef.current.addEventListener('ended', handleEnded)
      audioRef.current.addEventListener('loadstart', handleLoadStart)
      audioRef.current.addEventListener('canplay', handleCanPlay)
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', handleTimeUpdate)
        audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata)
        audioRef.current.removeEventListener('ended', handleEnded)
        audioRef.current.removeEventListener('loadstart', handleLoadStart)
        audioRef.current.removeEventListener('canplay', handleCanPlay)
      }
    }
  }, [playingId])

  const togglePlay = (trackId: string) => {
    if (playingId === trackId) {
      audioRef.current?.pause()
      setPlayingId(null)
    } else {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      setPlayingId(trackId)
      setLoading(trackId)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value)
    setVolume(v)
    setMuted(v === 0)
    if (audioRef.current) {
      audioRef.current.volume = v
    }
  }

  const handleMuteToggle = () => {
    if (audioRef.current) {
      audioRef.current.muted = !muted
    }
    setMuted(!muted)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <section id="playlists" className="section" aria-labelledby="playlists-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Écouter</p>
        <h2 id="playlists-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">Playlists à télécharger</h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          Écoutez gratuitement 30 secondes de chaque playlist. La version complète est à télécharger après achat.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Playlists">
          {playlists.map((playlist, index) => (
            <article
              key={playlist.id}
              className={cn(
                'relative rounded-2xl bg-bg2 border border-line overflow-hidden',
                'transition-all duration-300 hover:border-pink/50 hover:shadow-lg hover:shadow-pink/10',
                playingId === playlist.id && 'border-pink/50 bg-pink/5 shadow-xl shadow-pink/10'
              )}
              role="listitem"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative aspect-[4/3]">
                <div className="absolute inset-0">
                  <PlaylistArtwork playlist={playlist} isPlaying={playingId === playlist.id} loading={loading === playlist.id} />
                </div>
                <span className="absolute top-3 right-3 bd bg-bg/80 backdrop-blur-sm px-3 py-1 rounded-full border border-line/50 text-xs font-medium">
                  30 s gratuit
                </span>
              </div>

              <div className="p-4 space-y-3">
                <h3 className="font-syne font-bold text-lg">{playlist.fullTitle}</h3>
                <p className="text-sm text-mute">Version complète : {playlist.duration}</p>

                <audio
                  controls
                  preload="none"
                  controlsList="nodownload"
                  src={playlist.audioFile}
                  className="w-full h-10"
                  onPlay={() => {
                    if (playingId !== playlist.id) {
                      togglePlay(playlist.id)
                    }
                  }}
                  onPause={() => setPlayingId(null)}
                />

                <StripeCheckoutButton playlistId={playlist.id} playlistName={playlist.fullTitle} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={playingId ? playlists.find(t => t.id === playingId)?.audioFile : ''}
        onPlay={() => {}}
        onPause={() => {}}
        preload="none"
      />
    </section>
  )
}