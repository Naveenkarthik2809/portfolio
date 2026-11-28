import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const socials = [
  { icon: <FiGithub size={15} />, href: 'https://github.com/Naveenkarthik2809', label: 'GitHub' },
  { icon: <FiLinkedin size={15} />, href: 'https://www.linkedin.com/in/naveen-karthik-b-486a70333/', label: 'LinkedIn' },
  { icon: <FiMail size={15} />, href: 'mailto:naveenkarthik4518@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-bg">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px
                      bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8
                      flex flex-col sm:flex-row items-center justify-between gap-5">

        {/* Logo + tagline */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-accent font-semibold tracking-[0.15em] text-sm">NK.</span>
          <span className="hidden sm:block w-px h-4 bg-border" aria-hidden="true" />
          <span className="hidden sm:block text-[11px] text-muted font-light tracking-wide">
            Full Stack Developer & AI Enthusiast
          </span>
        </div>

        {/* Copyright */}
        <p className="text-muted text-[11px] text-center order-last sm:order-none">
          © {new Date().getFullYear()} Naveen Karthik B
        </p>

        {/* Socials */}
        <div className="flex items-center gap-1">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
              className="w-8 h-8 rounded-lg flex items-center justify-center
                         text-muted hover:text-accent hover:bg-white/[0.04]
                         transition-all duration-200"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
