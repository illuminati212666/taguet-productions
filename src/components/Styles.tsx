'use client'

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Music, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const tracks = [
  { id: 'abcd', title: 'ABCD', genre: 'Afro House', file: '/audio/apercu-abcd.mp3' },
  { id: 'chaih', title: 'Chaih', genre: 'House', file: '/audio/apercu-chaih.mp3' },
  { id: 'demon', title: 'Demon', genre: 'Tech House', file: '/audio/apercu-demon.mp3' },
  { id: 'fadak', title: 'Fadak', genre: 'Afro House', file: '/audio/apercu-fadak.mp3' },
  { id: 'impo', title: 'Impo', genre: 'Melodic House', file: '/audio/apercu-impo.mp3' },
  { id: 'louz', title: 'Louz', genre: 'Deep House', file: '/audio/apercu-louz.mp3' },
  { id: 'multi', title: 'Multi', genre: 'Open Format', file: '/audio/apercu-multi.mp3' },
  { id: 'news', title: 'News', genre: 'Commercial', file: '/audio/apercu-news.mp3' },
  { id: 'nour', title: 'Nour', genre: 'Afro House', file: '/audio/apercu-nour.mp3' },
  { id: 'remix', title: 'Remix', genre: 'Remix', file: '/audio/apercu-remix.mp3' },
  { id: 'tags', title: 'Tags', genre: 'Afro House', file: '/audio/apercu-tags.mp3' },
  { id: 'youston', title: 'Youston', genre: 'House', file: '/audio/apercu-youston.mp3' },
  { id: 'zgori', title: 'Zgori', genre: 'Tech House', file: '/audio/apercu-zgori.mp3' },
]

export default function Styles() {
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
    <section id="styles" className="section bg-bg2/50" aria-labelledby="styles-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Écouter</p>
        <h2 id="styles-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">Styles & Aperçus</h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          13 extraits representatifs. House, afro house, tech, melodic, open format — cliquez pour écouter.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label="Extraits audio">
          {tracks.map((track, index) => (
            <article
              key={track.id}
              className={cn(
                'relative p-5 rounded-2xl bg-bg2 border border-line',
                'transition-all duration-300 hover:border-pink/50 hover:shadow-lg hover:shadow-pink/10',
                playingId === track.id && 'border-pink/50 bg-pink/5 shadow-xl shadow-pink/10'
              )}
              role="listitem"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {loading === track.id ? (
                    <Loader2 className="w-6 h-6 text-pink animate-spin" aria-hidden="true" />
                  ) : playingId === track.id ? (
                    <Pause className="w-6 h-6 text-pink" aria-hidden="true" />
                  ) : (
                    <Play className="w-6 h-6 text-pink ml-1" aria-hidden="true" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-syne font-bold text-lg truncate pr-2">{track.title}</h3>
                    <span className="text-xs font-medium px-2.5 py-1 bg-pink/10 text-pink rounded-full whitespace-nowrap">
                      {track.genre}
                    </span>
                  </div>

                  <div className="relative h-2 bg-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink to-blue transition-all duration-100 ease-linear"
                      style={{ width: `${progress * 100}%` }}
                      role="progressbar"
                      aria-valuenow={Math.round(progress * 100)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progression de ${track.title}`}
                    />
                  </div>

                  <div className="flex items-center justify-between mt-2 text-xs text-mute">
                    <span>{formatTime(progress * duration)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => togglePlay(track.id)}
                className="absolute inset-0 w-full h-full z-10 opacity-0 hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg2 rounded-2xl"
                aria-label={playingId === track.id ? `Mettre en pause ${track.title}` : `Lire ${track.title}`}
              />
            </article>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-bg2 border border-line">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Music className="w-6 h-6 text-pink" aria-hidden="true" />
              <div>
                <p className="font-syne font-bold text-lg">Maintenant en lecture</p>
                <p className="text-sm text-mute">
                  {playingId ? tracks.find(t => t.id === playingId)?.title : 'Aucun morceau sélectionné'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleMuteToggle}
                className="p-2 rounded-full bg-bg hover:bg-line transition-colors"
                aria-label={muted ? 'Activer le son' : 'Couper le son'}
              >
                {muted ? <VolumeX className="w-5 h-5 text-mute" /> : <Volume2 className="w-5 h-5 text-ink" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-32 h-2 appearance-none bg-line rounded-full slider-thumb accent-pink"
                aria-label="Volume"
              />
            </div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={playingId ? tracks.find(t => t.id === playingId)?.file : ''}
        onPlay={() => {}}
        onPause={() => {}}
        preload="none"
      />

      <style jsx global>{`
        .slider-thumb::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #ff4fd8;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(255, 79, 216, 0.4);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 16px rgba(255, 79, 216, 0.6);
        }
        .slider-thumb::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #ff4fd8;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(255, 79, 216, 0.4);
        }
      `}</style>
    </section>
  )
}