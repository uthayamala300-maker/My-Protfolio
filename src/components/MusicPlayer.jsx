import { useEffect, useRef, useState } from 'react'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { backgroundMusicUrl } from '../data/assets'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showSoundPrompt, setShowSoundPrompt] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    audio.loop = true

    // Respect autoplay policy: try playing quietly; if blocked, keep prompt visible
    const tryAutoplay = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
        setShowSoundPrompt(false)
      } catch {
        setIsPlaying(false)
        setShowSoundPrompt(true)
      }
    }

    tryAutoplay()
  }, [])

  // Enable sound gracefully on first user click anywhere if prompt is active
  useEffect(() => {
    if (!showSoundPrompt) return undefined

    const handleFirstInteraction = async () => {
      const audio = audioRef.current
      if (!audio) return
      try {
        await audio.play()
        setIsPlaying(true)
        setShowSoundPrompt(false)
      } catch {
        // User can manually trigger via the player button
      }
    }

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true })
    return () => window.removeEventListener('pointerdown', handleFirstInteraction)
  }, [showSoundPrompt])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
        setShowSoundPrompt(false)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    const nextMuted = !isMuted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
  }

  if (!backgroundMusicUrl) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      <audio ref={audioRef} src={backgroundMusicUrl} preload="metadata" />

      {showSoundPrompt && !isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          className="animate-pulse rounded-full border border-cyan-400/60 bg-[#080c1a]/95 px-3 py-1.5 font-mono-code text-[11px] font-medium text-cyan-200 shadow-[0_0_16px_rgba(0,240,255,0.3)] backdrop-blur-md transition hover:border-fuchsia-400 hover:text-white"
        >
          Enable Sound ♪
        </button>
      )}

      <div className="flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-[#070a16]/90 px-3.5 py-2 shadow-[4px_4px_0_#ff007f,0_0_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 transition hover:bg-cyan-500/30"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>

        <div className="hidden sm:flex flex-col leading-tight pr-1">
          <span className="flex items-center gap-1.5 text-xs font-bold text-white">
            <Music className="h-3 w-3 text-fuchsia-400" />
            Sunflower
          </span>
          <span className="font-mono-code text-[10px] text-slate-400">Post Malone</span>
        </div>

        {/* Minimal Audio Visualizer Bars */}
        <div className="flex items-end gap-[2px] h-3.5 w-4 justify-center" aria-hidden="true">
          <span
            className={`w-[2px] rounded-full bg-cyan-400 transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-3.5 animate-bounce' : 'h-1.5 opacity-50'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-fuchsia-400 transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-2.5 animate-pulse' : 'h-1 opacity-50'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-rose-400 transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-3 animate-bounce' : 'h-1.5 opacity-50'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-fuchsia-400 hover:text-white"
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  )
}
