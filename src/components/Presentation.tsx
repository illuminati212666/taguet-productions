'use client'

import { useRef, useEffect, useState } from 'react'
import { Play, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Presentation() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPoster, setShowPoster] = useState(true)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setIsPlaying(!isPlaying)
    setShowPoster(false)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const handleEnded = () => {
      setIsPlaying(false)
      setShowPoster(true)
    }
    video.addEventListener('ended', handleEnded)
    return () => video.removeEventListener('ended', handleEnded)
  }, [])

  return (
    <section id="presentation" className="section" aria-labelledby="presentation-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Découvrir</p>
        <h2 id="presentation-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">
          Présentation
        </h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          Découvrez Taguet Productions en 40 secondes : la scène, les lumières et notre univers.
        </p>

        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden border border-line bg-bg2">
          <video
            ref={videoRef}
            className="w-full h-auto block"
            controls
            playsInline
            preload="metadata"
            poster="/videos/presentation-poster.jpg"
            aria-label="Vidéo de présentation Taguet Productions"
          >
            <source src="/videos/presentation.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la vidéo HTML5.
          </video>

          <button
            onClick={togglePlay}
            className={cn(
              'absolute inset-0 flex items-center justify-center z-10 transition-opacity',
              showPoster ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
            aria-label={isPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
            aria-hidden={!showPoster}
          >
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-r from-pink to-blue flex items-center justify-center shadow-2xl shadow-pink/30 hover:scale-110 transition-transform duration-300 group">
              <Play className="w-8 h-8 lg:w-10 lg:h-10 text-ink ml-1 group-hover:text-white transition-colors" aria-hidden="true" />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-ink/80 animate-pulse">
              Cliquer pour lire
            </div>
          </button>

          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-bg/80 backdrop-blur-sm px-4 py-2 rounded-full border border-line/50">
            <Volume2 className="w-4 h-4 text-mute" aria-hidden="true" />
            <span className="text-sm text-mute">Son activé</span>
          </div>
        </div>
      </div>
    </section>
  )
}