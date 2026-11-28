import { motion } from 'framer-motion'

const GOLD = '#c8a96e'
const sl = { fill: 'none', stroke: GOLD, strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round' }

// eslint-disable-next-line no-unused-vars
function float(y = 3, dur = 4, delay = 0) {
  return {
    animate: { y: [0, -y, 0] },
    transition: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
  }
}
// eslint-disable-next-line no-unused-vars
function pulse(delay = 0) {
  return {
    animate: { opacity: [0.18, 0.32, 0.18] },
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay },
  }
}

// ── Micro icons ───────────────────────────────────────────────────────────────

const MicroBraces = () => (
  <svg width="28" height="22" viewBox="0 0 28 22">
    <text x="1" y="16" fontSize="14" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.9">{'{}'}</text>
  </svg>
)

const MicroApi = () => (
  <svg width="36" height="20" viewBox="0 0 36 20">
    <rect x="1" y="3" width="34" height="14" rx="3" {...sl} />
    <text x="18" y="13" textAnchor="middle" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace">API</text>
  </svg>
)

const MicroDb = () => (
  <svg width="28" height="34" viewBox="0 0 28 34">
    <ellipse cx="14" cy="6" rx="11" ry="4" {...sl} />
    <ellipse cx="14" cy="28" rx="11" ry="4" {...sl} />
    <line x1="3" y1="6" x2="3" y2="28" {...sl} />
    <line x1="25" y1="6" x2="25" y2="28" {...sl} />
    <ellipse cx="14" cy="16" rx="11" ry="4" {...sl} opacity="0.4" />
  </svg>
)

const MicroArrow = () => (
  <svg width="40" height="14" viewBox="0 0 40 14">
    <line x1="2" y1="7" x2="32" y2="7" {...sl} />
    <polyline points="27,3 33,7 27,11" {...sl} />
    <circle cx="2" cy="7" r="2" {...sl} />
  </svg>
)

const MicroNodes = () => (
  <svg width="52" height="28" viewBox="0 0 52 28">
    <circle cx="6" cy="14" r="4" {...sl} />
    <circle cx="26" cy="6" r="4" {...sl} />
    <circle cx="26" cy="22" r="4" {...sl} />
    <circle cx="46" cy="14" r="4" {...sl} />
    <line x1="10" y1="14" x2="22" y2="8" {...sl} opacity="0.4" />
    <line x1="10" y1="14" x2="22" y2="20" {...sl} opacity="0.4" />
    <line x1="30" y1="8" x2="42" y2="14" {...sl} opacity="0.4" />
    <line x1="30" y1="20" x2="42" y2="14" {...sl} opacity="0.4" />
  </svg>
)

const MicroTerminal = () => (
  <svg width="44" height="30" viewBox="0 0 44 30">
    <rect x="1" y="1" width="42" height="28" rx="3" {...sl} />
    <line x1="1" y1="9" x2="43" y2="9" {...sl} />
    <text x="5" y="20" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.8">$ run</text>
    <rect x="5" y="22" width="4" height="5" rx="1" fill={GOLD} opacity="0.5" />
  </svg>
)

const MicroGit = () => (
  <svg width="28" height="36" viewBox="0 0 28 36">
    <circle cx="14" cy="5" r="3.5" {...sl} />
    <line x1="14" y1="8.5" x2="14" y2="16" {...sl} />
    <circle cx="14" cy="19" r="3.5" {...sl} />
    <path d="M14 22 Q24 22 24 29" {...sl} fill="none" />
    <circle cx="24" cy="31" r="3.5" {...sl} />
  </svg>
)

const MicroCloud = () => (
  <svg width="44" height="28" viewBox="0 0 44 28">
    <path d="M10 20 Q4 20 4 14 Q4 8 10 8 Q12 4 18 4 Q24 2 27 7 Q32 6 34 11 Q40 11 40 17 Q40 20 34 20 Z" {...sl} />
  </svg>
)

const MicroEtl = () => (
  <svg width="80" height="22" viewBox="0 0 80 22">
    <rect x="1" y="6" width="18" height="10" rx="2" {...sl} />
    <text x="10" y="13" textAnchor="middle" fontSize="5" fill={GOLD} stroke="none" fontFamily="monospace">ETL</text>
    <line x1="19" y1="11" x2="29" y2="11" {...sl} />
    <polyline points="26,8 30,11 26,14" {...sl} />
    <rect x="30" y="6" width="18" height="10" rx="2" {...sl} />
    <text x="39" y="13" textAnchor="middle" fontSize="5" fill={GOLD} stroke="none" fontFamily="monospace">SQL</text>
    <line x1="48" y1="11" x2="58" y2="11" {...sl} />
    <polyline points="55,8 59,11 55,14" {...sl} />
    <rect x="59" y="6" width="20" height="10" rx="2" {...sl} />
    <text x="69" y="13" textAnchor="middle" fontSize="5" fill={GOLD} stroke="none" fontFamily="monospace">Load</text>
  </svg>
)

const MicroCode = () => (
  <svg width="36" height="20" viewBox="0 0 36 20">
    <polyline points="10,4 2,10 10,16" {...sl} />
    <polyline points="26,4 34,10 26,16" {...sl} />
    <line x1="20" y1="2" x2="16" y2="18" {...sl} opacity="0.6" />
  </svg>
)

const MicroGear = () => (
  <svg width="26" height="26" viewBox="0 0 26 26">
    <circle cx="13" cy="13" r="4" {...sl} />
    {[0,45,90,135,180,225,270,315].map((deg, i) => {
      const r = Math.PI * deg / 180
      const x1 = 13 + 6 * Math.cos(r), y1 = 13 + 6 * Math.sin(r)
      const x2 = 13 + 10 * Math.cos(r), y2 = 13 + 10 * Math.sin(r)
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} {...sl} />
    })}
    <circle cx="13" cy="13" r="10" {...sl} opacity="0.3" />
  </svg>
)

// ── Divider configs per section transition ────────────────────────────────────
const CONFIGS = [
  // Hero → About
  [
    { el: <MicroCode />,     x: '8%',  delay: 0,   floatY: 3, dur: 5   },
    { el: <MicroArrow />,    x: '28%', delay: 0.5, floatY: 2, dur: 4.5 },
    { el: <MicroBraces />,   x: '50%', delay: 1,   floatY: 4, dur: 6   },
    { el: <MicroGear />,     x: '72%', delay: 0.3, floatY: 3, dur: 5.5 },
    { el: <MicroCloud />,    x: '88%', delay: 0.8, floatY: 2, dur: 4   },
  ],
  // About → Skills
  [
    { el: <MicroNodes />,    x: '6%',  delay: 0.2, floatY: 3, dur: 5   },
    { el: <MicroApi />,      x: '30%', delay: 0,   floatY: 2, dur: 4.5 },
    { el: <MicroGit />,      x: '55%', delay: 0.7, floatY: 4, dur: 6   },
    { el: <MicroDb />,       x: '80%', delay: 0.4, floatY: 3, dur: 5   },
  ],
  // Skills → Experience
  [
    { el: <MicroTerminal />, x: '10%', delay: 0,   floatY: 3, dur: 5   },
    { el: <MicroEtl />,      x: '35%', delay: 0.6, floatY: 2, dur: 5.5 },
    { el: <MicroCloud />,    x: '75%', delay: 0.3, floatY: 3, dur: 4.5 },
    { el: <MicroGear />,     x: '90%', delay: 1,   floatY: 2, dur: 6   },
  ],
  // Experience → Projects
  [
    { el: <MicroBraces />,   x: '5%',  delay: 0.4, floatY: 3, dur: 5   },
    { el: <MicroDb />,       x: '28%', delay: 0,   floatY: 4, dur: 6   },
    { el: <MicroArrow />,    x: '52%', delay: 0.8, floatY: 2, dur: 4.5 },
    { el: <MicroNodes />,    x: '78%', delay: 0.2, floatY: 3, dur: 5.5 },
  ],
  // Projects → Certifications
  [
    { el: <MicroCode />,     x: '8%',  delay: 0,   floatY: 3, dur: 5   },
    { el: <MicroApi />,      x: '32%', delay: 0.5, floatY: 2, dur: 4.5 },
    { el: <MicroGit />,      x: '58%', delay: 1,   floatY: 4, dur: 6   },
    { el: <MicroCloud />,    x: '84%', delay: 0.3, floatY: 3, dur: 5   },
  ],
  // Certifications → Achievements
  [
    { el: <MicroGear />,     x: '6%',  delay: 0.6, floatY: 2, dur: 5.5 },
    { el: <MicroEtl />,      x: '28%', delay: 0,   floatY: 3, dur: 5   },
    { el: <MicroBraces />,   x: '62%', delay: 0.4, floatY: 4, dur: 6   },
    { el: <MicroDb />,       x: '86%', delay: 0.9, floatY: 2, dur: 4.5 },
  ],
  // Achievements → Coding
  [
    { el: <MicroNodes />,    x: '5%',  delay: 0.2, floatY: 3, dur: 5   },
    { el: <MicroTerminal />, x: '30%', delay: 0.7, floatY: 2, dur: 4.5 },
    { el: <MicroArrow />,    x: '56%', delay: 0,   floatY: 3, dur: 5.5 },
    { el: <MicroCode />,     x: '82%', delay: 0.5, floatY: 4, dur: 6   },
  ],
  // Coding → Contact
  [
    { el: <MicroApi />,      x: '8%',  delay: 0,   floatY: 3, dur: 5   },
    { el: <MicroGit />,      x: '32%', delay: 0.4, floatY: 2, dur: 4.5 },
    { el: <MicroCloud />,    x: '55%', delay: 0.8, floatY: 4, dur: 6   },
    { el: <MicroGear />,     x: '80%', delay: 0.2, floatY: 3, dur: 5   },
  ],
]

export default function SectionDivider({ index = 0 }) {
  const items = CONFIGS[index % CONFIGS.length]

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 48 }}
      aria-hidden="true"
    >
      {/* centre line */}
      <div
        className="absolute top-1/2 left-0 right-0"
        style={{
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, rgba(200,169,110,0.08) 20%, rgba(200,169,110,0.14) 50%, rgba(200,169,110,0.08) 80%, transparent 100%)`,
          transform: 'translateY(-50%)',
        }}
      />

      {/* micro icons */}
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: item.x,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.26,
          }}
          animate={{ y: [0, -item.floatY, 0] }}
          transition={{ duration: item.dur, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
        >
          {item.el}
        </motion.div>
      ))}
    </div>
  )
}
