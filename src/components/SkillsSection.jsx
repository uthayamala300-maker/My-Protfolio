import { motion } from 'framer-motion'
import { Code2, Cpu, ShieldAlert, Users, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolioData'

const GROUP_ICONS = {
  cybersecurity: ShieldAlert,
  'security-tools': Wrench,
  'programming-web': Code2,
  'data-ai-platforms': Cpu,
  'soft-skills': Users,
}

const ACCENT_STYLES = {
  cyan: {
    card: 'border-cyan-400/30 hover:border-cyan-400/75 hover:shadow-[6px_6px_0_#00f0ff]',
    header: 'text-cyan-300',
    badge: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
    count: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
  },
  magenta: {
    card: 'border-fuchsia-400/30 hover:border-fuchsia-400/75 hover:shadow-[6px_6px_0_#ff007f]',
    header: 'text-fuchsia-300',
    badge: 'border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200',
    count: 'border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-300',
  },
  crimson: {
    card: 'border-rose-400/30 hover:border-rose-400/75 hover:shadow-[6px_6px_0_#ff2a55]',
    header: 'text-rose-300',
    badge: 'border-rose-400/35 bg-rose-500/10 text-rose-200',
    count: 'border-rose-400/35 bg-rose-500/10 text-rose-300',
  },
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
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
          <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-fuchsia-300">
            <Cpu className="h-3.5 w-3.5" />
            <span>02 // Technical &amp; Soft Skills</span>
          </div>
          <h2
            data-text="SKILLS & TOOLKIT"
            className="sv-glitch mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
          >
            SKILLS &amp; TOOLKIT
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Categorized cybersecurity domains, offensive and defensive tooling, programming stack, platforms, and leadership competencies.
        </p>
      </motion.div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = GROUP_ICONS[group.id] || Code2
          const style = ACCENT_STYLES[group.accent] || ACCENT_STYLES.cyan
          const isWide = group.id === 'soft-skills'

          return (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`flex flex-col rounded-xl border bg-[#090d1b]/85 p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${style.card} ${
                isWide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className={`flex items-center gap-2.5 font-display text-lg font-bold ${style.header}`}>
                  <Icon className="h-5 w-5 shrink-0" />
                  <h3 className="text-white">{group.title}</h3>
                </div>
                <span
                  className={`rounded border px-2 py-0.5 font-mono-code text-[11px] font-semibold ${style.count}`}
                >
                  {group.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-md border px-2.5 py-1 font-mono-code text-xs font-medium ${style.badge}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
