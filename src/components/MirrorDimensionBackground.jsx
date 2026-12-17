import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { cityscapeUrl } from '../data/assets'

export default function MirrorDimensionBackground() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.6,
  })

  // Camera diving into the upside-down neon cityscape + Mirror Dimension 3D warping
  const cityScale = useTransform(smoothProgress, [0, 0.25, 0.55, 0.85, 1], [1.05, 1.18, 1.32, 1.44, 1.54])
  const cityY = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '-4%', '-9%'])
  const rotateX = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, 5.5, -3.5, 6, 1.5])
  const rotateY = useTransform(smoothProgress, [0, 0.3, 0.65, 1], [0, -5, 4.5, -2])
  const rotateZ = useTransform(smoothProgress, [0, 0.35, 0.7, 1], [0, -2.4, 2.2, -1])

  // Geometric Mirror Dimension prism folding transforms
  const shardRotateA = useTransform(smoothProgress, [0, 1], [0, 68])
  const shardRotateB = useTransform(smoothProgress, [0, 1], [18, -54])
  const shardScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.18, 1.35])

  // Subtle Spider-Verse RGB glitch transition pulse between scroll sections
  const [glitchPulse, setGlitchPulse] = useState(false)
  const lastBucketRef = useRef(0)
  const timerRef = useRef(null)

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const bucket = Math.floor(latest * 5) // 5 section thresholds
    if (bucket !== lastBucketRef.current) {
      lastBucketRef.current = bucket
      setGlitchPulse(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setGlitchPulse(false), 210)
    }
  })

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#05060d]"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Warping Upside-Down Neon Cityscape */}
      <motion.div
        style={{
          scale: cityScale,
          y: cityY,
          rotateX,
          rotateY,
          rotateZ,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="absolute -inset-8 origin-center"
      >
        <img
          src={cityscapeUrl}
          alt=""
          className="h-full w-full object-cover object-top select-none opacity-75"
        />

        {/* Brief RGB Chromatic Split Layer during section transitions */}
        <div
          className={`absolute inset-0 transition-opacity duration-150 mix-blend-screen ${
            glitchPulse ? 'opacity-50' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${cityscapeUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'top center',
            transform: glitchPulse ? 'translate3d(-7px, 2px, 0) scale(1.01)' : 'none',
            filter: 'hue-rotate(155deg) saturate(2.2)',
          }}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-150 mix-blend-screen ${
            glitchPulse ? 'opacity-45' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${cityscapeUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'top center',
            transform: glitchPulse ? 'translate3d(7px, -2px, 0) scale(1.01)' : 'none',
            filter: 'hue-rotate(-75deg) saturate(2.2)',
          }}
        />
      </motion.div>

      {/* Doctor Strange Mirror Dimension Geometric Kaleidoscope Facets */}
      <motion.svg
        style={{ rotate: shardRotateA, scale: shardScale, willChange: 'transform' }}
        viewBox="0 0 1200 1200"
        className="absolute -inset-24 h-[125%] w-[125%] opacity-[0.15]"
      >
        <defs>
          <linearGradient id="mirrorCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ff007f" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="mirrorMagenta" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff007f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <polygon
          points="600,70 1060,340 940,860 600,1120 240,880 150,350"
          fill="none"
          stroke="url(#mirrorCyan)"
          strokeWidth="1.5"
        />
        <polygon
          points="600,190 920,420 790,910 390,910 270,430"
          fill="none"
          stroke="url(#mirrorMagenta)"
          strokeWidth="1.2"
        />
        <line x1="600" y1="70" x2="600" y2="1120" stroke="#00f0ff" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="150" y1="350" x2="940" y2="860" stroke="#ff007f" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="1060" y1="340" x2="240" y2="880" stroke="#00f0ff" strokeOpacity="0.2" strokeWidth="1" />
      </motion.svg>

      <motion.svg
        style={{ rotate: shardRotateB, scale: shardScale, willChange: 'transform' }}
        viewBox="0 0 1200 1200"
        className="absolute -inset-24 h-[125%] w-[125%] opacity-[0.11]"
      >
        <polygon
          points="600,120 990,600 600,1080 210,600"
          fill="none"
          stroke="#ff2a55"
          strokeWidth="1.5"
        />
        <polygon
          points="320,250 880,250 880,950 320,950"
          fill="none"
          stroke="#00f0ff"
          strokeWidth="1"
          strokeDasharray="10 14"
        />
      </motion.svg>

      {/* Spider-Verse Halftone Texture + Scanlines */}
      <div className="absolute inset-0 halftone-overlay opacity-45" />
      <div className="absolute inset-0 scanlines opacity-65" />

      {/* Readability Gradient Scrims */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 28%, rgba(5,6,13,0.34) 0%, rgba(5,6,13,0.74) 55%, rgba(5,6,13,0.92) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05060d]/55 via-[#05060d]/45 to-[#05060d]/92" />

      {/* Glitch horizontal bar flash on section transitions */}
      {glitchPulse && (
        <div className="absolute inset-x-0 top-1/3 h-12 bg-gradient-to-r from-cyan-400/20 via-fuchsia-500/25 to-rose-500/20 blur-[1px] mix-blend-screen" />
      )}
    </div>
  )
}
