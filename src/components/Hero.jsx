import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'

const roles = ['Full Stack Developer', 'AI Enthusiast', 'Problem Solver', 'React Developer']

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
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((roleIdx + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />

      <div className="section-wrapper relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm tracking-widest mb-6">Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
            Naveen<br />
            <span className="text-accent">Karthik B</span>
          </h1>

          <div className="flex items-center gap-2 mb-6 h-10">
            <span className="text-xl md:text-2xl text-gray-300 font-light">{displayed}</span>
            <span className="w-0.5 h-6 bg-accent animate-blink" />
          </div>

          <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
            Building scalable web applications and intelligent systems — turning complex problems into elegant, user-centric solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              className="btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <a
              href="https://drive.google.com/file/d/1eoiQ6sFjZS99Hsu4lovtgLXaGkOHb6bf/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <HiArrowDown size={20} />
        </motion.div>
      </div>
    </section>
  )
}
