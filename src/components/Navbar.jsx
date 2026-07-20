import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

const links = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Achievements', 'Coding', 'Contact']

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
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-mono text-accent font-semibold tracking-wider text-sm">NK.</span>

        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className={`px-3 py-2 text-sm rounded-md transition-all duration-200 font-medium ${
                  active === l ? 'text-accent' : 'text-gray-400 hover:text-white'
                }`}
              >
                {l === 'Coding' ? 'Coding Profiles' : l}
              </button>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-surface border-b border-border px-6 pb-4">
          {links.map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className={`block w-full text-left py-3 text-sm border-b border-border/50 last:border-0 transition-colors ${
                active === l ? 'text-accent' : 'text-gray-400'
              }`}
            >
              {l === 'Coding' ? 'Coding Profiles' : l}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
