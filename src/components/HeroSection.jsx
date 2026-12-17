import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, ShieldCheck, Terminal } from 'lucide-react'
import { portraitUrl, resumePdfUrl } from '../data/assets'
import { HERO_PROFILE, HERO_SKILLS } from '../data/portfolioData'

// Orbit coordinates evenly framing the expanded portrait perimeter (zero face overlap)
const ORBIT_POSITIONS = [
  { top: '3%', left: '50%' },
  { top: '7%', left: '68%' },
  { top: '17%', left: '83%' },
  { top: '32%', left: '93%' },
  { top: '50%', left: '97%' },
  { top: '68%', left: '93%' },
  { top: '83%', left: '83%' },
  { top: '93%', left: '68%' },
  { top: '97%', left: '50%' },
  { top: '93%', left: '32%' },
  { top: '83%', left: '17%' },
  { top: '68%', left: '7%' },
  { top: '50%', left: '3%' },
  { top: '32%', left: '7%' },
  { top: '17%', left: '17%' },
  { top: '7%', left: '32%' },
]

function SkillIconBadge({ skill, index, position }) {
  const [failed, setFailed] = useState(false)

  return (
    <motion.div
      style={position}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, index % 2 === 0 ? -7 : 7, 0],
      }}
      transition={{
        opacity: { duration: 0.4, delay: 0.15 + index * 0.03 },
        scale: { duration: 0.4, delay: 0.15 + index * 0.03 },
        y: {
          duration: 3.2 + (index % 4) * 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.15,
        },
      }}
      className="group absolute -translate-x-1/2 -translate-y-1/2 z-20"
    >
      <div
        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/20 bg-[#090d1c]/90 p-2 backdrop-blur-md transition-all duration-200 group-hover:scale-125 group-hover:border-cyan-400"
        style={{
          boxShadow: `0 0 14px ${skill.accent}33, 2px 2px 0 rgba(0,240,255,0.28)`,
        }}
      >
        {!failed ? (
          <img
            src={skill.icon}
            alt={skill.name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="font-mono-code text-[10px] font-bold text-cyan-300">
            {skill.name.slice(0, 3).toUpperCase()}
          </span>
        )}
      </div>

      {/* Tooltip */}
      <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-cyan-400/60 bg-[#050814]/95 px-2 py-0.5 font-mono-code text-[11px] font-medium text-cyan-200 opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100">
        {skill.name}
      </div>
    </motion.div>
  )
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Name, Role, Bio, CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-sm">
            <Terminal className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono-code text-xs font-medium tracking-wider text-cyan-200">
              UNIVERSITY OF VAVUNIYA // BICT (HONS) 2025–2029
            </span>
          </div>

          <div className="space-y-3">
            <h1
              data-text={HERO_PROFILE.name}
              className="sv-glitch font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl leading-[1.03]"
            >
              {HERO_PROFILE.name}
            </h1>

            <p className="font-mono-code text-sm sm:text-base font-semibold leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-rose-400">
              {HERO_PROFILE.role}
            </p>
          </div>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
            {HERO_PROFILE.bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-300 bg-cyan-400/15 px-6 py-3 text-sm font-bold uppercase tracking-wider text-cyan-100 shadow-[4px_4px_0_#ff007f] transition-all hover:-translate-y-0.5 hover:bg-cyan-400/25 hover:shadow-[6px_6px_0_#ff007f]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 text-cyan-300" />
            </a>

            <a
              href={resumePdfUrl}
              download="Shakeeban_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-fuchsia-400/70 bg-fuchsia-500/15 px-6 py-3 text-sm font-bold uppercase tracking-wider text-fuchsia-100 shadow-[4px_4px_0_#00f0ff] transition-all hover:-translate-y-0.5 hover:bg-fuchsia-500/25 hover:shadow-[6px_6px_0_#00f0ff]"
            >
              <Download className="h-4 w-4 text-fuchsia-300" />
              Download CV
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-mono-code text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              Hydra CTF 2026 — 1st Place
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-fuchsia-400" />
              PovertyHack 2025 — 1st Place
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-rose-400" />
              TryHackMe #1 Silver League
            </span>
          </div>
        </motion.div>

        {/* Right Column: Portrait Cutout + Floating Skill Orbit */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="relative h-[360px] w-full max-w-[380px] sm:h-[560px] sm:max-w-[580px] lg:h-[600px] lg:max-w-[610px] flex items-center justify-center">
            {/* Mirror Dimension Geometric Halo Rings behind Portrait */}
            <div className="absolute inset-4 sm:inset-6 rounded-full border border-cyan-400/25 bg-gradient-to-tr from-cyan-500/10 via-transparent to-fuchsia-500/15 blur-[1px]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-6 sm:inset-8 rounded-full border border-dashed border-cyan-400/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-10 sm:inset-14 rounded-full border border-dotted border-fuchsia-400/35"
            />

            {/* Spider-Verse Comic Neon Portrait Frame (blended for non-transparent portrait) */}
            {portraitUrl && (
              <div className="relative z-10 flex items-center justify-center">
                {/* Offset RGB Comic Frame Layers */}
                <div
                  aria-hidden="true"
                  className="absolute h-[314px] w-[314px] sm:h-[428px] sm:w-[428px] lg:h-[448px] lg:w-[448px] -translate-x-2.5 -translate-y-2.5 rounded-full border-2 border-cyan-400/75 blur-[0.3px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-[314px] w-[314px] sm:h-[428px] sm:w-[428px] lg:h-[448px] lg:w-[448px] translate-x-2.5 translate-y-2.5 rounded-full border-2 border-fuchsia-500/75 blur-[0.3px]"
                />

                {/* Masked & Edge-Blended Medallion */}
                <div className="relative h-[310px] w-[310px] sm:h-[424px] sm:w-[424px] lg:h-[444px] lg:w-[444px] overflow-hidden rounded-full border-2 border-white/80 bg-[#080c1c] shadow-[0_0_45px_rgba(0,240,255,0.3),0_0_70px_rgba(255,0,127,0.2)]">
                  <img
                    src={portraitUrl}
                    alt="Selvartnam Shakeeban portrait"
                    className="h-full w-full scale-[1.06] object-cover object-top brightness-[0.95] contrast-[1.06] saturate-[1.05]"
                  />

                  {/* Subtle Spider-Verse Halftone & Neon Edge Blending */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 halftone-card opacity-35 mix-blend-multiply"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 42%, rgba(0,240,255,0.02) 45%, rgba(11,16,38,0.45) 76%, rgba(5,6,13,0.9) 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_26px_rgba(0,240,255,0.42),inset_0_0_18px_rgba(255,0,127,0.32)]"
                  />
                </div>
              </div>
            )}

            {/* Floating Tech & Security Icons (Desktop/Tablet Orbit) */}
            <div className="hidden sm:block absolute inset-0">
              {HERO_SKILLS.map((skill, idx) => (
                <SkillIconBadge
                  key={skill.name}
                  skill={skill}
                  index={idx}
                  position={ORBIT_POSITIONS[idx % ORBIT_POSITIONS.length]}
                />
              ))}
            </div>
          </div>

          {/* Mobile Responsive Compact Skill Grid (clean on small viewports) */}
          <div className="mt-4 grid grid-cols-4 gap-2.5 sm:hidden w-full max-w-sm">
            {HERO_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center gap-1 rounded-lg border border-white/15 bg-[#0a0e1d]/90 p-2 text-center"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className="h-6 w-6 object-contain"
                />
                <span className="font-mono-code text-[10px] text-slate-300 truncate w-full">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
