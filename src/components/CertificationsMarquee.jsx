import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Maximize2 } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'

const NORMAL_SPEED_PX_PER_SEC = 52
const HOVER_SPEED_PX_PER_SEC = 6 // Gentle slowdown on hover

export default function CertificationsMarquee({ onOpenLightbox }) {
  const trackRef = useRef(null)
  const offsetRef = useRef(null)
  const velocityRef = useRef(NORMAL_SPEED_PX_PER_SEC)
  const isHoveredRef = useRef(false)
  const [hoveredId, setHoveredId] = useState(null)

  const loopedCerts = [...CERTIFICATIONS, ...CERTIFICATIONS]

  useEffect(() => {
    let frameId
    let lastTime = performance.now()

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const track = trackRef.current
      if (track) {
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          if (offsetRef.current === null) {
            offsetRef.current = -halfWidth
          }

          const targetSpeed = isHoveredRef.current
            ? HOVER_SPEED_PX_PER_SEC
            : NORMAL_SPEED_PX_PER_SEC
          velocityRef.current += (targetSpeed - velocityRef.current) * 0.1

          // Positive increment moves track continuously left-to-right
          offsetRef.current += velocityRef.current * dt
          if (offsetRef.current >= 0) {
            offsetRef.current -= halfWidth
          }

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
        }
      }

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <section id="certifications" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-rose-300">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>05 // Verified Credentials</span>
            </div>
            <h2
              data-text="CERTIFICATIONS"
              className="sv-glitch mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
            >
              CERTIFICATIONS
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Hover any credential to slow the stream and inspect; click for full-size view.
          </p>
        </motion.div>
      </div>

      {/* Edge Fade Masks + Continuous Left-to-Right Marquee Track */}
      <div className="relative w-full overflow-hidden py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 sm:w-28 bg-gradient-to-r from-[#05060d] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 sm:w-28 bg-gradient-to-l from-[#05060d] to-transparent" />

        <div ref={trackRef} className="flex w-max items-stretch gap-6 will-change-transform px-3">
          {loopedCerts.map((cert, index) => {
            const uniqueKey = `${cert.id}-${index}`
            const isActive = hoveredId === uniqueKey

            return (
              <div
                key={uniqueKey}
                onMouseEnter={() => {
                  isHoveredRef.current = true
                  setHoveredId(uniqueKey)
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false
                  setHoveredId(null)
                }}
                onClick={() =>
                  onOpenLightbox({
                    title: cert.title,
                    subtitle: `${cert.issuer} • ${cert.date}`,
                    description: 'Verified competition, training, and technical credential.',
                    images: [{ url: cert.url, fileName: cert.fileName }],
                  })
                }
                className={`cert-card-glitch group relative w-[270px] sm:w-[320px] shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-[#090d1c]/90 p-3 backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'scale-[1.06] border-cyan-300 z-10 shadow-[0_0_28px_rgba(0,240,255,0.5),0_0_40px_rgba(255,0,127,0.3)]'
                    : 'border-white/15 hover:border-cyan-400/70'
                }`}
              >
                {/* Certificate Image + RGB Glitch Hover Layers */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg bg-[#04060e]">
                  <img
                    src={cert.url}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />

                  {/* Small Spider-Verse RGB Glitch Duplicate Layers */}
                  <img
                    src={cert.url}
                    alt=""
                    aria-hidden="true"
                    className="cert-glitch-layer-cyan pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen"
                    style={{ filter: 'hue-rotate(150deg) saturate(2)' }}
                  />
                  <img
                    src={cert.url}
                    alt=""
                    aria-hidden="true"
                    className="cert-glitch-layer-magenta pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen"
                    style={{ filter: 'hue-rotate(-85deg) saturate(2)' }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-end justify-end p-2.5">
                    <span className="inline-flex items-center gap-1 rounded bg-black/80 px-2 py-1 font-mono-code text-[10px] text-cyan-200 border border-cyan-400/40">
                      <Maximize2 className="h-3 w-3" />
                      Preview
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-3 space-y-1 px-0.5">
                  <h3 className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-300">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 font-mono-code text-[11px] text-slate-400">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="shrink-0 text-fuchsia-300">{cert.date}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
