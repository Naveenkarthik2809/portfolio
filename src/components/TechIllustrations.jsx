import { motion } from 'framer-motion'

const GOLD = '#c8a96e'
const s = { fill: 'none', stroke: GOLD, strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const sl = { ...s, strokeWidth: 1 }
// eslint-disable-next-line no-unused-vars
const st = { ...s, strokeWidth: 1.5 }

function float(y = 5, dur = 4, delay = 0) {
  return {
    animate: { y: [0, -y, 0] },
    transition: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
  }
}
function pulse(delay = 0) {
  return {
    animate: { opacity: [0.22, 0.38, 0.22] },
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay },
  }
}
function drift(delay = 0) {
  return {
    animate: { y: [0, -4, 0], rotate: [0, 1, 0] },
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
  }
}

// ── API Window ────────────────────────────────────────────────────────────────
function ApiWindow() {
  return (
    <motion.svg width="110" height="80" viewBox="0 0 110 80" {...s} style={{ overflow: 'visible' }}>
      {/* window frame */}
      <rect x="1" y="1" width="108" height="78" rx="6" {...sl} />
      {/* title bar */}
      <line x1="1" y1="16" x2="109" y2="16" {...sl} />
      <circle cx="12" cy="8.5" r="2.5" {...sl} />
      <circle cx="21" cy="8.5" r="2.5" {...sl} />
      <circle cx="30" cy="8.5" r="2.5" {...sl} />
      {/* POST badge */}
      <rect x="8" y="24" width="28" height="10" rx="2" {...sl} />
      <text x="22" y="32" textAnchor="middle" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace">POST</text>
      {/* endpoint line */}
      <line x1="42" y1="29" x2="100" y2="29" {...sl} />
      {/* GET badge */}
      <rect x="8" y="40" width="24" height="10" rx="2" {...sl} />
      <text x="20" y="48" textAnchor="middle" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace">GET</text>
      <line x1="38" y1="45" x2="100" y2="45" {...sl} />
      {/* response lines */}
      <line x1="8" y1="60" x2="60" y2="60" {...sl} opacity="0.5" />
      <line x1="8" y1="67" x2="45" y2="67" {...sl} opacity="0.3" />
    </motion.svg>
  )
}

// ── Database Cylinder ─────────────────────────────────────────────────────────
function Database() {
  return (
    <motion.svg width="56" height="72" viewBox="0 0 56 72">
      <ellipse cx="28" cy="12" rx="22" ry="7" {...sl} />
      <ellipse cx="28" cy="60" rx="22" ry="7" {...sl} />
      <line x1="6" y1="12" x2="6" y2="60" {...sl} />
      <line x1="50" y1="12" x2="50" y2="60" {...sl} />
      <ellipse cx="28" cy="30" rx="22" ry="7" {...sl} opacity="0.5" />
      <ellipse cx="28" cy="46" rx="22" ry="7" {...sl} opacity="0.3" />
    </motion.svg>
  )
}

// ── ETL Pipeline ──────────────────────────────────────────────────────────────
function EtlPipeline() {
  return (
    <motion.svg width="160" height="52" viewBox="0 0 160 52">
      {/* Extract */}
      <rect x="1" y="16" width="36" height="20" rx="4" {...sl} />
      <text x="19" y="29" textAnchor="middle" fontSize="6.5" fill={GOLD} stroke="none" fontFamily="monospace">Extract</text>
      {/* arrow */}
      <line x1="37" y1="26" x2="55" y2="26" {...sl} />
      <polyline points="51,22 55,26 51,30" {...sl} />
      {/* Transform */}
      <rect x="55" y="16" width="50" height="20" rx="4" {...sl} />
      <text x="80" y="29" textAnchor="middle" fontSize="6.5" fill={GOLD} stroke="none" fontFamily="monospace">Transform</text>
      {/* arrow */}
      <line x1="105" y1="26" x2="123" y2="26" {...sl} />
      <polyline points="119,22 123,26 119,30" {...sl} />
      {/* Load */}
      <rect x="123" y="16" width="36" height="20" rx="4" {...sl} />
      <text x="141" y="29" textAnchor="middle" fontSize="6.5" fill={GOLD} stroke="none" fontFamily="monospace">Load</text>
      {/* decorative dots above */}
      <circle cx="19" cy="8" r="2" {...sl} opacity="0.4" />
      <circle cx="80" cy="8" r="2" {...sl} opacity="0.4" />
      <circle cx="141" cy="8" r="2" {...sl} opacity="0.4" />
      <line x1="19" y1="10" x2="19" y2="16" {...sl} opacity="0.3" />
      <line x1="80" y1="10" x2="80" y2="16" {...sl} opacity="0.3" />
      <line x1="141" y1="10" x2="141" y2="16" {...sl} opacity="0.3" />
    </motion.svg>
  )
}

// ── Neural Network ────────────────────────────────────────────────────────────
function NeuralNet() {
  const nodes = {
    l: [[20, 18], [20, 38], [20, 58]],
    m: [[60, 10], [60, 28], [60, 46], [60, 64]],
    r: [[100, 22], [100, 46]],
  }
  const lines = []
  nodes.l.forEach(([x1, y1]) =>
    nodes.m.forEach(([x2, y2]) => lines.push({ x1, y1, x2, y2 }))
  )
  nodes.m.forEach(([x1, y1]) =>
    nodes.r.forEach(([x2, y2]) => lines.push({ x1, y1, x2, y2 }))
  )
  return (
    <motion.svg width="120" height="76" viewBox="0 0 120 76">
      {lines.map((l, i) => (
        <line key={i} {...l} stroke={GOLD} strokeWidth="0.7" opacity="0.25" />
      ))}
      {[...nodes.l, ...nodes.m, ...nodes.r].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4.5" {...sl} />
      ))}
    </motion.svg>
  )
}

// ── Terminal ──────────────────────────────────────────────────────────────────
function Terminal() {
  return (
    <motion.svg width="100" height="70" viewBox="0 0 100 70">
      <rect x="1" y="1" width="98" height="68" rx="5" {...sl} />
      <line x1="1" y1="14" x2="99" y2="14" {...sl} />
      <circle cx="10" cy="7.5" r="2" {...sl} />
      <circle cx="18" cy="7.5" r="2" {...sl} />
      <circle cx="26" cy="7.5" r="2" {...sl} />
      {/* prompt lines */}
      <text x="8" y="27" fontSize="7" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.9">$ npm run dev</text>
      <text x="8" y="39" fontSize="7" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.6">▶ ready on :5173</text>
      <text x="8" y="51" fontSize="7" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.4">$ git push origin</text>
      {/* cursor */}
      <rect x="8" y="57" width="5" height="7" rx="1" fill={GOLD} opacity="0.5" />
    </motion.svg>
  )
}

// ── Git Branch ────────────────────────────────────────────────────────────────
function GitBranch() {
  return (
    <motion.svg width="80" height="90" viewBox="0 0 80 90">
      {/* main branch */}
      <circle cx="20" cy="10" r="5" {...sl} />
      <line x1="20" y1="15" x2="20" y2="35" {...sl} />
      <circle cx="20" cy="40" r="5" {...sl} />
      <line x1="20" y1="45" x2="20" y2="65" {...sl} />
      <circle cx="20" cy="70" r="5" {...sl} />
      {/* feature branch */}
      <path d="M20 40 Q50 40 55 55" {...sl} fill="none" />
      <circle cx="55" cy="58" r="5" {...sl} />
      <path d="M55 63 Q55 75 20 75" {...sl} fill="none" />
      {/* labels */}
      <text x="30" y="13" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.7">main</text>
      <text x="62" y="61" fontSize="6" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.7">feat</text>
    </motion.svg>
  )
}

// ── Cloud / Server ────────────────────────────────────────────────────────────
function CloudServer() {
  return (
    <motion.svg width="80" height="56" viewBox="0 0 80 56">
      {/* cloud shape */}
      <path d="M20 38 Q8 38 8 28 Q8 18 18 18 Q20 10 30 10 Q40 6 46 14 Q54 12 58 20 Q68 20 68 30 Q68 38 58 38 Z" {...sl} />
      {/* server lines inside */}
      <line x1="22" y1="26" x2="56" y2="26" {...sl} opacity="0.5" />
      <line x1="22" y1="31" x2="48" y2="31" {...sl} opacity="0.3" />
      {/* drop line */}
      <line x1="40" y1="38" x2="40" y2="50" {...sl} opacity="0.5" />
      <rect x="32" y="50" width="16" height="5" rx="2" {...sl} opacity="0.5" />
    </motion.svg>
  )
}

// ── JSON Braces ───────────────────────────────────────────────────────────────
function JsonBraces() {
  return (
    <motion.svg width="64" height="72" viewBox="0 0 64 72">
      <text x="4" y="20" fontSize="13" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.9">{'{'}</text>
      <text x="12" y="34" fontSize="8" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.6">"key":</text>
      <text x="12" y="46" fontSize="8" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.5">"value"</text>
      <text x="4" y="62" fontSize="13" fill={GOLD} stroke="none" fontFamily="monospace" opacity="0.9">{'}'}</text>
    </motion.svg>
  )
}

// ── Analytics Graph ───────────────────────────────────────────────────────────
function AnalyticsGraph() {
  return (
    <motion.svg width="90" height="60" viewBox="0 0 90 60">
      {/* axes */}
      <line x1="10" y1="50" x2="85" y2="50" {...sl} />
      <line x1="10" y1="10" x2="10" y2="50" {...sl} />
      {/* bars */}
      <rect x="18" y="34" width="10" height="16" {...sl} opacity="0.6" />
      <rect x="33" y="24" width="10" height="26" {...sl} opacity="0.7" />
      <rect x="48" y="18" width="10" height="32" {...sl} opacity="0.8" />
      <rect x="63" y="28" width="10" height="22" {...sl} opacity="0.6" />
      {/* trend line */}
      <polyline points="23,34 38,24 53,18 68,28" stroke={GOLD} strokeWidth="1" fill="none" opacity="0.4" />
      {/* dots on trend */}
      <circle cx="23" cy="34" r="2" {...sl} opacity="0.5" />
      <circle cx="38" cy="24" r="2" {...sl} opacity="0.5" />
      <circle cx="53" cy="18" r="2" {...sl} opacity="0.5" />
      <circle cx="68" cy="28" r="2" {...sl} opacity="0.5" />
    </motion.svg>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function TechIllustrations() {
  return (
    <div className="relative w-full h-full min-h-[420px] hidden md:block" aria-hidden="true">

      {/* ETL Pipeline — top center, largest */}
      <motion.div
        className="absolute"
        style={{ top: '4%', left: '50%', transform: 'translateX(-50%)', opacity: 0.28 }}
        {...float(4, 5, 0)}
      >
        <EtlPipeline />
      </motion.div>

      {/* API Window — left */}
      <motion.div
        className="absolute"
        style={{ top: '22%', left: '2%', opacity: 0.25 }}
        {...drift(0.8)}
      >
        <ApiWindow />
      </motion.div>

      {/* Neural Net — right */}
      <motion.div
        className="absolute"
        style={{ top: '18%', right: '2%', opacity: 0.22 }}
        {...float(5, 6, 1.2)}
      >
        <NeuralNet />
      </motion.div>

      {/* Terminal — bottom left */}
      <motion.div
        className="absolute"
        style={{ bottom: '12%', left: '4%', opacity: 0.26 }}
        {...drift(2)}
      >
        <Terminal />
      </motion.div>

      {/* Database — center */}
      <motion.div
        className="absolute"
        style={{ top: '44%', left: '44%', transform: 'translateX(-50%)', opacity: 0.24 }}
        {...float(4, 5.5, 0.5)}
      >
        <Database />
      </motion.div>

      {/* Git Branch — right center */}
      <motion.div
        className="absolute"
        style={{ top: '42%', right: '4%', opacity: 0.22 }}
        {...float(3, 7, 1.8)}
      >
        <GitBranch />
      </motion.div>

      {/* JSON Braces — bottom center */}
      <motion.div
        className="absolute"
        style={{ bottom: '8%', left: '38%', opacity: 0.28 }}
        {...pulse(0.4)}
      >
        <JsonBraces />
      </motion.div>

      {/* Analytics Graph — bottom right */}
      <motion.div
        className="absolute"
        style={{ bottom: '10%', right: '2%', opacity: 0.24 }}
        {...drift(1.4)}
      >
        <AnalyticsGraph />
      </motion.div>

      {/* Cloud Server — top right accent */}
      <motion.div
        className="absolute"
        style={{ top: '6%', right: '6%', opacity: 0.2 }}
        {...float(3, 6.5, 2.5)}
      >
        <CloudServer />
      </motion.div>

    </div>
  )
}
