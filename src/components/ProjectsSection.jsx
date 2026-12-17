import { motion } from 'framer-motion'
import { Code2, ExternalLink, Images, Layers } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'

const ACCENT_STYLES = {
  cyan: {
    border: 'hover:border-cyan-400/80',
    shadow: 'hover:shadow-[6px_6px_0_#00f0ff,-4px_-4px_24px_rgba(255,0,127,0.16)]',
    badge: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200',
  },
  magenta: {
    border: 'hover:border-fuchsia-400/80',
    shadow: 'hover:shadow-[6px_6px_0_#ff007f,-4px_-4px_24px_rgba(0,240,255,0.16)]',
    badge: 'border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200',
  },
  crimson: {
    border: 'hover:border-rose-400/80',
    shadow: 'hover:shadow-[6px_6px_0_#ff2a55,-4px_-4px_24px_rgba(0,240,255,0.16)]',
    badge: 'border-rose-400/40 bg-rose-500/10 text-rose-200',
  },
}

export default function ProjectsSection({ onOpenLightbox }) {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            <span>03 // Engineered Builds</span>
          </div>
          <h2
            data-text="FEATURED PROJECTS"
            className="sv-glitch mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
          >
            FEATURED PROJECTS
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Security triage tooling, low-latency AI systems, IoT hardware, and full-stack builds. Click any card to inspect gallery captures.
        </p>
      </motion.div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => {
          const style = ACCENT_STYLES[project.accent] || ACCENT_STYLES.cyan
          const hasLinks = Boolean(project.github || project.demo)

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              onClick={() =>
                onOpenLightbox({
                  title: project.title,
                  subtitle: project.tech.join(' • '),
                  problem: project.problem,
                  contribution: project.contribution,
                  tech: project.tech,
                  description: `${project.summary} ${project.details}`,
                  images: project.images,
                  github: project.github,
                  demo: project.demo,
                })
              }
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/15 bg-[#090d1b]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 ${style.border} ${style.shadow}`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050711]">
                {project.cover && (
                  <img
                    src={project.cover}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1b] via-transparent to-black/20" />

                {/* Image Count Pill */}
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono-code text-[11px] text-slate-200 backdrop-blur-sm">
                  <Images className="h-3 w-3 text-cyan-300" />
                  Screenshots: {project.images.length}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>

                  <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                    <p>
                      <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                        Problem:{' '}
                      </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-fuchsia-300">
                        My Contribution:{' '}
                      </span>
                      {project.contribution}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  {/* Tools & Technologies */}
                  <div className="space-y-1.5">
                    <span className="block font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Tools &amp; Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className={`rounded-md border px-2 py-0.5 font-mono-code text-[11px] font-medium ${style.badge}`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Screenshots + Optional Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs font-mono-code">
                    <span className="inline-flex items-center gap-1.5 text-cyan-300 group-hover:underline">
                      <Code2 className="h-3.5 w-3.5" />
                      Screenshots ({project.images.length})
                    </span>

                    {hasLinks && (
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] uppercase tracking-wider text-slate-500">
                          Links:
                        </span>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-slate-200 transition hover:text-fuchsia-300"
                          >
                            GitHub
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-cyan-200 transition hover:text-cyan-300"
                          >
                            Demo
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
