import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

const RESUME_PATH = '/images/Naveen_Karthik_resume_nov26.pdf'

const links = [
  'Home', 'About', 'Skills', 'Experience',
  'Projects', 'Certifications', 'Achievements', 'Coding', 'Contact',
]

function getLinkLabel(l) {
  return l === 'Coding' ? 'Coding Profiles' : l
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = links.map(l => document.getElementById(l.toLowerCase()))
      const current = sections.findLast(s => s && window.scrollY >= s.offsetTop - 120)
      if (current) setActive(current.id.charAt(0).toUpperCase() + current.id.slice(1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = id => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        scrolled
          ? 'bg-bg/90 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="font-mono text-accent font-semibold tracking-[0.15em] text-sm
                     hover:text-white transition-colors duration-200"
          aria-label="Scroll to top"
        >
          NK.
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-0.5" role="list">
          {links.map(l => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className={`relative px-3 py-2 text-[13px] rounded-lg transition-all duration-200 font-medium ${
                  active === l
                    ? 'text-accent'
                    : 'text-gray-500 hover:text-white hover:bg-white/[0.04]'
                }`}
                aria-current={active === l ? 'page' : undefined}
              >
                {getLinkLabel(l)}
                {/* Active dot indicator */}
                {active === l && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1
                                   bg-accent rounded-full" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
          <li className="ml-3">
            <a
              href={RESUME_PATH}
              download="Naveen_Karthik_Resume.pdf"
              className="btn-primary"
              style={{ padding: '7px 16px', fontSize: '13px' }}
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors duration-200
                     w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/5"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-b border-white/[0.06] px-6 pb-5 pt-2"
          style={{ background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(20px)' }}>
          {links.map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className={`block w-full text-left py-3 text-sm border-b border-white/[0.05]
                          last:border-0 transition-colors duration-200 font-medium ${
                active === l ? 'text-accent' : 'text-gray-500 hover:text-white'
              }`}
              aria-current={active === l ? 'page' : undefined}
            >
              {getLinkLabel(l)}
            </button>
          ))}
          <a
            href={RESUME_PATH}
            download="Naveen_Karthik_Resume.pdf"
            className="block mt-4 btn-primary w-full text-center"
            onClick={() => setOpen(false)}
          >
            Download Resume
          </a>
        </div>
      )}
    </nav>
  )
}
