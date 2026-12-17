import { useState } from 'react'
import { Download, Menu, Shield, X } from 'lucide-react'
import { resumePdfUrl } from '../data/assets'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Connect', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/20 bg-[#05060d]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-wider text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-400/60 bg-cyan-500/10 text-cyan-300 shadow-[2px_2px_0_#ff007f] transition-transform group-hover:-translate-y-0.5">
            <Shield className="h-4 w-4" />
          </span>
          <span className="font-mono-code text-xs sm:text-sm">
            <span className="text-cyan-300">SHAKEEBAN</span>
            <span className="text-fuchsia-400">.SEC</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-fuchsia-500 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumePdfUrl}
            download="Shakeeban_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md border border-fuchsia-500/60 bg-fuchsia-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-fuchsia-200 shadow-[3px_3px_0_#00f0ff] transition-all hover:-translate-y-0.5 hover:bg-fuchsia-500/25"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="lg:hidden rounded-md border border-cyan-400/40 bg-slate-900/80 p-2 text-cyan-300"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-cyan-400/20 bg-[#070914]/95 px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm font-medium text-slate-200 hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumePdfUrl}
            download="Shakeeban_Resume.pdf"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 rounded-md border border-fuchsia-500/60 bg-fuchsia-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-fuchsia-200"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
