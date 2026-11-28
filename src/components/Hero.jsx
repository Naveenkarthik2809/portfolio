import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const RESUME_PATH = '/images/Naveen_Karthik_resume_nov26.pdf'

const roles = [
  'Full Stack Developer',
  'AI Enthusiast',
  'Problem Solver',
  'React Developer',
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((roleIdx + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.025)_1px,transparent_1px)] bg-[size:72px_72px]" />
      {/* Vignette fades */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(200,169,110,0.07),transparent)]" />

      <div className="section-wrapper relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Pre-label */}
            <p className="font-mono text-accent text-[11px] tracking-[0.25em] uppercase mb-6 flex items-center gap-3">
              <span className="w-6 h-px bg-accent/60" aria-hidden="true" />
              Hello, I'm
            </p>

            {/* Name */}
            <h1 className="text-6xl sm:text-7xl md:text-[5.5rem] font-bold text-white leading-[1.05] mb-5 tracking-tight">
              Naveen
              <br />
              <span className="text-accent">Karthik B</span>
            </h1>

            {/* Typewriter role */}
            <div
              className="flex items-center gap-2 mb-7 h-9"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="text-lg md:text-xl text-gray-400 font-light tracking-wide">
                {displayed}
              </span>
              <span
                className="inline-block w-[2px] h-5 bg-accent animate-blink rounded-full"
                aria-hidden="true"
              />
            </div>

            {/* Bio */}
            <p className="text-gray-400 text-base md:text-[17px] max-w-[520px] mb-10 leading-[1.75] font-light">
              Building scalable web applications and intelligent systems — turning complex problems
              into elegant, user-centric solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <button
                className="btn-primary"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View Projects
              </button>
              <a href={RESUME_PATH} download="Naveen_Karthik_Resume.pdf" className="btn-outline">
                Download Resume
              </a>
            </div>

            {/* Socials */}
            <motion.div
              className="flex items-center gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {[
                { href: 'https://github.com/Naveenkarthik2809', icon: <FiGithub size={18} />, label: 'GitHub' },
                { href: 'https://www.linkedin.com/in/naveen-karthik-b-486a70333/', icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
                { href: 'mailto:naveenkarthik4518@gmail.com', icon: <FiMail size={18} />, label: 'Email' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="btn-ghost text-muted"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
              <span className="ml-3 w-16 h-px bg-border" aria-hidden="true" />
              <span className="ml-3 text-[11px] font-mono text-muted tracking-widest">
                naveenkarthik.dev
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted/50"
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <span className="w-px h-8 bg-gradient-to-b from-transparent to-muted/40" />
          <HiArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  )
}
