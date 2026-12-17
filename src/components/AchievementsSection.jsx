import { motion } from 'framer-motion'
import { Award, Camera, Trophy } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolioData'

const BADGE_COLORS = {
  cyan: 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200',
  magenta: 'border-fuchsia-400/60 bg-fuchsia-500/15 text-fuchsia-200',
  crimson: 'border-rose-400/60 bg-rose-500/15 text-rose-200',
}

const HOVER_COLORS = {
  cyan: 'hover:border-cyan-400/80 hover:shadow-[6px_6px_0_#00f0ff]',
  magenta: 'hover:border-fuchsia-400/80 hover:shadow-[6px_6px_0_#ff007f]',
  crimson: 'hover:border-rose-400/80 hover:shadow-[6px_6px_0_#ff2a55]',
}

export default function AchievementsSection({ onOpenLightbox }) {
  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-fuchsia-300">
            <Trophy className="h-3.5 w-3.5" />
            <span>04 // Field Victories &amp; Leadership</span>
          </div>
          <h2
            data-text="COMPETITIONS & LEADERSHIP"
            className="sv-glitch mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
          >
            COMPETITIONS &amp; LEADERSHIP
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Selected CTF podium finishes, hackathon wins, and university cybersecurity workshop leadership. Click any highlight for event photos.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((item, idx) => {
          const badgeClass = BADGE_COLORS[item.accent] || BADGE_COLORS.cyan
          const hoverClass = HOVER_COLORS[item.accent] || HOVER_COLORS.cyan

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() =>
                onOpenLightbox({
                  title: item.title,
                  subtitle: item.meta,
                  description: item.summary,
                  images: item.images,
                })
              }
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/15 bg-[#090d1b]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 ${hoverClass}`}
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050711]">
                {item.cover && (
                  <img
                    src={item.cover}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1b] via-black/15 to-black/30" />

                <span
                  className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded border px-2.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wider backdrop-blur-md ${badgeClass}`}
                >
                  <Award className="h-3 w-3" />
                  {item.badge}
                </span>

                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono-code text-[11px] text-slate-200 backdrop-blur-sm">
                  <Camera className="h-3 w-3 text-fuchsia-300" />
                  {item.images.length}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                <div className="space-y-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-white transition-colors group-hover:text-fuchsia-300">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">{item.summary}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono-code text-[11px] text-slate-400">
                  <span className="truncate pr-2">{item.meta}</span>
                  <span className="shrink-0 text-cyan-300 group-hover:underline">
                    View Gallery →
                  </span>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
