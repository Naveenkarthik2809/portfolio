import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TOKENS = [
  '{ }', '< />', '( )', '[ ]', '=>', 'SQL', 'API', 'AI',
  'ETL', 'Git', 'C++', 'React', 'fn()', 'POST', 'GET',
  'async', 'await', 'npm', 'Docker', 'JSON',
]

function rand(min, max) { return Math.random() * (max - min) + min }

function makeToken(id) {
  return {
    id,
    text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
    x: rand(3, 92),        // vw %
    y: rand(5, 90),        // vh %
    size: rand(11, 17),
    duration: rand(14, 28),
    delay: rand(0, 6),
    floatY: rand(-60, -120),
    floatX: rand(-20, 20),
    opacity: rand(0.18, 0.32),
  }
}

export default function AmbientCanvas() {
  const [tokens, setTokens] = useState([])
  const [reduced, setReduced] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const counter = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true)
      return
    }
    if (window.innerWidth < 768) {
      setIsMobile(true)
      return
    }
    // spawn 10 tokens staggered
    const initial = Array.from({ length: 10 }, () => makeToken(counter.current++))
    setTokens(initial)
  }, [])

  if (reduced || isMobile) return null

  return (
    <>
      {/* Fixed overlay — sits above section backgrounds, below content */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 3 }}
      >
        {tokens.map(t => (
          <motion.span
            key={t.id}
            initial={{ opacity: 0, y: 0, x: 0 }}
            animate={{
              opacity: [0, t.opacity, t.opacity, 0],
              y: [0, t.floatY * 0.5, t.floatY],
              x: [0, t.floatX * 0.5, t.floatX],
            }}
            transition={{
              duration: t.duration,
              delay: t.delay,
              ease: 'easeInOut',
              times: [0, 0.2, 0.8, 1],
            }}
            onAnimationComplete={() => {
              setTokens(prev =>
                prev.map(tok =>
                  tok.id === t.id ? { ...makeToken(counter.current++), x: rand(3, 92), y: rand(5, 90) } : tok
                )
              )
            }}
            style={{
              position: 'absolute',
              left: `${t.x}vw`,
              top: `${t.y}vh`,
              fontSize: t.size,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#c8a96e',
              fontWeight: 500,
              letterSpacing: '0.05em',
              userSelect: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {t.text}
          </motion.span>
        ))}
      </div>

      {/* Grid pulse lines */}
      <GridPulse />

      {/* Data flow dots */}
      <DataFlow />
    </>
  )
}

// ── Grid pulse: occasional glowing line sweeps ────────────────────────────────
function GridPulse() {
  const [pulses, setPulses] = useState([])
  const counter = useRef(0)

  useEffect(() => {
    const spawn = () => {
      const id = counter.current++
      const axis = Math.random() < 0.5 ? 'h' : 'v'
      const pos = rand(8, 92) // %
      setPulses(p => [...p, { id, axis, pos }])
      setTimeout(() => setPulses(p => p.filter(x => x.id !== id)), 3000)
      setTimeout(spawn, rand(5000, 9000))
    }
    const t = setTimeout(spawn, rand(2000, 4000))
    return () => clearTimeout(t)
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
      <AnimatePresence>
        {pulses.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scaleX: p.axis === 'h' ? 0 : 1, scaleY: p.axis === 'v' ? 0 : 1 }}
            animate={{ opacity: [0, 0.22, 0.22, 0], scaleX: 1, scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: 'easeInOut', times: [0, 0.15, 0.75, 1] }}
            style={{
              position: 'absolute',
              background: p.axis === 'h'
                ? 'linear-gradient(90deg, transparent 0%, #c8a96e 30%, #c8a96e 70%, transparent 100%)'
                : 'linear-gradient(180deg, transparent 0%, #c8a96e 30%, #c8a96e 70%, transparent 100%)',
              ...(p.axis === 'h'
                ? { top: `${p.pos}%`, left: 0, right: 0, height: 1, transformOrigin: 'left center' }
                : { left: `${p.pos}%`, top: 0, bottom: 0, width: 1, transformOrigin: 'center top' }),
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

// ── Data flow: small dots travelling across screen ────────────────────────────
function DataFlow() {
  const dots = useRef(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      y: rand(10, 90),
      delay: rand(0, 12),
      duration: rand(10, 20),
      size: rand(2.5, 4),
      opacity: rand(0.35, 0.55),
      vertical: Math.random() < 0.3,
    }))
  ).current

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
      {dots.map(d => (
        <motion.div
          key={d.id}
          animate={d.vertical
            ? { y: ['10vh', '90vh'], opacity: [0, d.opacity, d.opacity, 0] }
            : { x: ['-2vw', '102vw'], opacity: [0, d.opacity, d.opacity, 0] }
          }
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            repeatDelay: rand(3, 8),
            ease: 'linear',
            times: [0, 0.1, 0.9, 1],
          }}
          style={{
            position: 'absolute',
            ...(d.vertical
              ? { left: `${rand(5, 95)}%`, top: 0 }
              : { top: `${d.y}%`, left: 0 }),
            width: d.size,
            height: d.size,
            borderRadius: '50%',
            background: '#c8a96e',
            boxShadow: `0 0 ${d.size * 2}px rgba(200,169,110,0.6)`,
          }}
        />
      ))}
    </div>
  )
}
