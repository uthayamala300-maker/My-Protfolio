import { motion } from 'framer-motion'
import { Compass, Globe2, GraduationCap, Sparkles, Target, User } from 'lucide-react'
import { ABOUT_PROFILE, EDUCATION_LIST } from '../data/portfolioData'

const EDU_ACCENTS = {
  cyan: {
    border: 'border-cyan-400/35 hover:border-cyan-400/75',
    badge: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200',
    dot: 'bg-cyan-400 shadow-[0_0_10px_#00f0ff]',
  },
  magenta: {
    border: 'border-fuchsia-400/35 hover:border-fuchsia-400/75',
    badge: 'border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200',
    dot: 'bg-fuchsia-400 shadow-[0_0_10px_#ff007f]',
  },
}

export default function AboutEducationSection() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl scroll-mt-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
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
            <User className="h-3.5 w-3.5" />
            <span>01 // Profile &amp; Academic Background</span>
          </div>
          <h2
            data-text="ABOUT & EDUCATION"
            className="sv-glitch mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
          >
            ABOUT &amp; EDUCATION
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Academic foundation, engineering direction, core domains, and spoken languages.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* About Me Panel */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-cyan-400/30 bg-[#090d1b]/85 p-6 sm:p-7 backdrop-blur-md comic-panel-cyan space-y-6"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-md border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-cyan-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              About Me
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              {ABOUT_PROFILE.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Career Objective */}
            <div className="rounded-lg border border-fuchsia-400/30 bg-[#060914]/90 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-fuchsia-300">
                <Target className="h-3.5 w-3.5" />
                <span>Career Objective</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {ABOUT_PROFILE.careerObjective}
              </p>
            </div>

            {/* Languages */}
            <div className="rounded-lg border border-cyan-400/30 bg-[#060914]/90 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-cyan-300">
                <Globe2 className="h-3.5 w-3.5" />
                <span>Languages</span>
              </div>
              <ul className="space-y-1 text-sm text-slate-200">
                {ABOUT_PROFILE.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white">{lang.name}</span>
                    <span className="font-mono-code text-xs text-slate-400">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Interests */}
          <div className="space-y-2.5 border-t border-white/10 pt-4">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-slate-400">
              <Compass className="h-3.5 w-3.5 text-cyan-300" />
              <span>Core Interests</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ABOUT_PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-md border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 font-mono-code text-xs font-medium text-cyan-200"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Education Panel */}
        <motion.article
          id="education"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5 flex flex-col rounded-xl border border-fuchsia-400/30 bg-[#090d1b]/85 p-6 sm:p-7 backdrop-blur-md comic-panel-magenta space-y-5"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-md border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-fuchsia-200">
            <GraduationCap className="h-3.5 w-3.5 text-fuchsia-300" />
            Education
          </div>

          <div className="relative space-y-4">
            {EDUCATION_LIST.map((edu) => {
              const style = EDU_ACCENTS[edu.accent] || EDU_ACCENTS.cyan

              return (
                <div
                  key={edu.id}
                  className={`rounded-lg border bg-[#060914]/90 p-4 transition-colors space-y-2 ${style.border}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${style.dot}`} />
                      <h3 className="font-display text-base font-bold text-white">
                        {edu.institution}
                      </h3>
                    </div>
                    {edu.period && (
                      <span
                        className={`rounded border px-2 py-0.5 font-mono-code text-[11px] font-medium ${style.badge}`}
                      >
                        {edu.period}
                      </span>
                    )}
                  </div>

                  <p className="pl-5 text-sm font-medium text-slate-200">{edu.program}</p>

                  {edu.highlights && (
                    <p className="pl-5 font-mono-code text-xs leading-relaxed text-slate-400">
                      {edu.highlights}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </motion.article>
      </div>
    </section>
  )
}
