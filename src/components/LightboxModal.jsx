import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'

export default function LightboxModal({ item, initialIndex = 0, onClose }) {
  const images = item?.images || []
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  useEffect(() => {
    setActiveIndex(initialIndex)
  }, [item, initialIndex])

  useEffect(() => {
    if (!item) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length)
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, images.length, onClose])

  if (!item) return null

  const activeImage = images[activeIndex] || images[0]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-cyan-400/50 bg-[#080b16] shadow-[8px_8px_0_#ff007f,0_0_50px_rgba(0,240,255,0.2)]"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="mt-0.5 text-xs font-mono-code text-cyan-300">{item.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-slate-300 transition hover:border-fuchsia-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image Viewport */}
          <div className="relative flex flex-1 items-center justify-center bg-[#04050b] p-3 sm:p-5 overflow-hidden min-h-[240px]">
            {activeImage && (
              <img
                src={activeImage.url}
                alt={`${item.title} — ${activeIndex + 1}`}
                className="max-h-[50vh] w-auto rounded-lg object-contain shadow-[0_0_30px_rgba(0,0,0,0.7)]"
              />
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 bg-black/75 p-2 text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 bg-black/75 p-2 text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Description + Structured Project Fields + Thumbnails */}
          <div className="max-h-[38vh] overflow-y-auto border-t border-white/10 bg-[#090d1b] px-4 py-3.5 sm:px-6 space-y-3">
            {item.problem || item.contribution ? (
              <div className="space-y-2 text-sm text-slate-300 leading-relaxed">
                {item.problem && (
                  <p>
                    <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      Problem:{' '}
                    </span>
                    {item.problem}
                  </p>
                )}
                {item.contribution && (
                  <p>
                    <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                      My Contribution:{' '}
                    </span>
                    {item.contribution}
                  </p>
                )}
                {item.tech?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                      Tools &amp; Technologies:
                    </span>
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 font-mono-code text-[11px] text-cyan-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              item.description && (
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              )
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {images.length > 1 ? (
                <div className="flex items-center gap-2 overflow-x-auto py-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400 mr-1">
                    Screenshots:
                  </span>
                  {images.map((img, idx) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`h-12 w-16 shrink-0 overflow-hidden rounded border-2 transition ${
                        idx === activeIndex
                          ? 'border-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.5)]'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={`Thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <span className="font-mono-code text-xs text-slate-400">
                  Screenshots: 1 / 1 visual capture
                </span>
              )}

              {(item.github || item.demo) && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                    Links:
                  </span>
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/50 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {item.demo && (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-fuchsia-400/50 bg-fuchsia-500/15 px-3.5 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/30"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
