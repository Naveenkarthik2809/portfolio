import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { useInView } from '../hooks/useInView'

const profiles = [
  {
    platform: 'LeetCode',
    handle: '@Naveen_Karthik_B',
    url: 'https://leetcode.com/u/Naveen_Karthik_B/',
    stats: [
      { label: 'Problems Solved', value: '370+' },
      { label: 'Max Rating', value: '1679' },
      { label: 'Global Rank', value: '388,001' },
    ],
    color: '#f89f1b',
    colorDim: 'rgba(248,159,27,0.08)',
  },
  {
    platform: 'Skillrack',
    handle: '@Naveen Karthik B',
    url: 'https://www.skillrack.com/faces/resume.xhtml?id=515001&key=9a95ee713551d1cde381cb75b9a0ef51f50aceac',
    stats: [
      { label: 'Programs Solved', value: '1250+' },
      { label: 'Global Rank', value: '476,189' },
      { label: 'Certificates', value: '10+' },
    ],
    color: '#c8a96e',
    colorDim: 'rgba(200,169,110,0.08)',
  },
]

export default function CodingProfiles() {
  const [ref, inView] = useInView()

  return (
    <section id="coding">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Competitive Coding</p>
          <h2 className="section-title">Coding Profiles</h2>
          <div className="section-divider" />

          <div className="grid md:grid-cols-2 gap-5">
            {profiles.map((p, i) => (
              <motion.div
                key={p.platform}
                className="relative rounded-2xl border border-border overflow-hidden
                           hover:border-accent/25 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                style={{
                  background: 'linear-gradient(145deg, #191919 0%, #161616 100%)',
                }}
              >
                {/* Colour accent strip at top */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${p.color}60, transparent)` }}
                />

                <div className="p-7">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {p.platform}
                      </h3>
                      <p className="text-xs font-mono mt-1" style={{ color: p.color }}>
                        {p.handle}
                      </p>
                    </div>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost text-xs border border-border hover:border-accent/40"
                      style={{ borderRadius: '8px', padding: '6px 12px' }}
                      aria-label={`Visit ${p.platform} profile`}
                    >
                      Profile <FiExternalLink size={11} />
                    </a>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    {p.stats.map(s => (
                      <div
                        key={s.label}
                        className="rounded-xl border border-border/60 p-4 text-center
                                   flex flex-col items-center gap-1"
                        style={{ background: p.colorDim }}
                      >
                        <span
                          className="text-2xl font-bold leading-none tracking-tight"
                          style={{ color: p.color }}
                        >
                          {s.value}
                        </span>
                        <span className="text-[9px] font-mono text-muted leading-tight text-center">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
