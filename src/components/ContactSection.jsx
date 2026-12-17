import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react'
import { resumePdfUrl } from '../data/assets'
import { HERO_PROFILE } from '../data/portfolioData'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(HERO_PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  return (
    <footer
      id="contact"
      className="relative border-t border-cyan-400/20 bg-[#050711]/90 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-cyan-400/35 bg-[#090d1d]/90 p-6 sm:p-10 comic-panel-cyan"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Heading */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-cyan-300">
                <Terminal className="h-3.5 w-3.5" />
                <span>06 // Contact &amp; Connect</span>
              </div>
              <h2
                data-text="LET'S BUILD & SECURE"
                className="sv-glitch font-display text-3xl font-extrabold text-white sm:text-4xl"
              >
                LET&apos;S BUILD &amp; SECURE
              </h2>
              <p className="max-w-md text-sm sm:text-base text-slate-300 leading-relaxed">
                Open to cybersecurity internships, DevSecOps / cloud security roles, CTF collaborations, and full-stack engineering builds.
              </p>

              <div className="pt-2">
                <a
                  href={resumePdfUrl}
                  download="Shakeeban_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-fuchsia-400 bg-fuchsia-500/20 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#00f0ff] transition-all hover:-translate-y-0.5 hover:bg-fuchsia-500/30"
                >
                  <Download className="h-4 w-4 text-cyan-300" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>

            {/* Right Contact Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Location */}
              <div className="rounded-xl border border-white/15 bg-[#060914] p-4 space-y-1.5">
                <div className="flex items-center gap-2 font-mono-code text-xs text-cyan-300">
                  <MapPin className="h-4 w-4" />
                  <span>LOCATION</span>
                </div>
                <p className="text-sm font-medium text-white">{HERO_PROFILE.location}</p>
              </div>

              {/* GitHub */}
              <a
                href={HERO_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-[#060914] p-4 space-y-1.5 transition hover:border-fuchsia-400/60 group"
              >
                <div className="flex items-center gap-2 font-mono-code text-xs text-fuchsia-300">
                  <Github className="h-4 w-4" />
                  <span>GITHUB</span>
                </div>
                <p className="truncate text-sm font-medium text-white group-hover:text-fuchsia-300">
                  github.com/uthayamala300-maker
                </p>
              </a>

              {/* Email + Copy */}
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#060914] p-4">
                <a
                  href={`mailto:${HERO_PROFILE.email}`}
                  className="space-y-1 group"
                >
                  <div className="flex items-center gap-2 font-mono-code text-xs text-cyan-300">
                    <Mail className="h-4 w-4" />
                    <span>EMAIL</span>
                  </div>
                  <p className="text-sm font-medium text-white group-hover:text-cyan-300 break-all">
                    {HERO_PROFILE.email}
                  </p>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 font-mono-code text-xs text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={HERO_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="sm:col-span-2 flex items-center justify-between rounded-xl border border-white/15 bg-[#060914] p-4 transition hover:border-cyan-400/60 group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-rose-300">
                    <Linkedin className="h-4 w-4" />
                    <span>LINKEDIN</span>
                  </div>
                  <p className="truncate text-sm font-medium text-white group-hover:text-cyan-300">
                    linkedin.com/in/selvartnam-shakeeban-643935369
                  </p>
                </div>
                <span className="ml-3 shrink-0 font-mono-code text-xs text-cyan-300">
                  Connect →
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono-code text-slate-500">
          <span>© 2026 SELVARTNAM SHAKEEBAN // ALL RIGHTS RESERVED</span>
          <span>CYBERSECURITY • FULL-STACK • DEVSECOPS</span>
        </div>

        <p className="mt-3 border-t border-white/10 pt-3 text-center sm:text-left font-mono-code text-[11px] leading-relaxed text-slate-500">
          Credits &amp; Attributions: Built with{' '}
          <span className="text-slate-400">React</span>,{' '}
          <span className="text-slate-400">Vite</span>,{' '}
          <span className="text-slate-400">Tailwind CSS</span> &amp;{' '}
          <span className="text-slate-400">Framer Motion</span> • Icons by{' '}
          <span className="text-slate-400">Lucide</span>,{' '}
          <span className="text-slate-400">Devicon</span> &amp;{' '}
          <span className="text-slate-400">Simple Icons</span> • Fonts via{' '}
          <span className="text-slate-400">Google Fonts</span> (Syne, Space Grotesk, Bangers, JetBrains Mono) • External assets: neon cityscape backdrop &amp; &ldquo;Sunflower&rdquo; background audio.
        </p>
      </div>
    </footer>
  )
}
