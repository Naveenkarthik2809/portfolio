import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientCanvas from './components/AmbientCanvas'
import MouseGlow from './components/MouseGlow'
import SectionDivider from './components/SectionDivider'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'

function Loader() {
  return (
    <motion.div
      className="fixed inset-0 bg-bg flex items-center justify-center z-[100]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="font-mono text-accent text-2xl font-semibold tracking-widest"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        NK.
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      <AmbientCanvas />
      <MouseGlow />
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      {!loading && (
        <>
          <Navbar />
          <main style={{ position: 'relative', zIndex: 10 }}>
            <Hero />
            <SectionDivider index={0} />
            <About />
            <SectionDivider index={1} />
            <Skills />
            <SectionDivider index={2} />
            <Experience />
            <SectionDivider index={3} />
            <Projects />
            <SectionDivider index={4} />
            <Certifications />
            <SectionDivider index={5} />
            <Achievements />
            <SectionDivider index={6} />
            <CodingProfiles />
            <SectionDivider index={7} />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
