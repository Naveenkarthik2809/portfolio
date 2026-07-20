import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiExternalLink } from 'react-icons/fi'

const profiles = [
  {
    platform: 'LeetCode',
    handle: '@Naveen_Karthik_B',
    url: 'https://leetcode.com/u/Naveen_Karthik_B/',
    stats: [
      { label: 'Problems Solved', value: '250+' },
      { label: 'Max Rating', value: '1500' },
      { label: 'Global Rank', value: '925860' },
    ],
    color: '#f89f1b',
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

          <div className="grid md:grid-cols-2 gap-6">
            {profiles.map((p, i) => (
              <motion.div
                key={p.platform}
                className="card group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{p.platform}</h3>
                    <p className="text-xs font-mono mt-0.5" style={{ color: p.color }}>{p.handle}</p>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-accent border border-border hover:border-accent/50 px-3 py-1.5 rounded-md transition-all duration-200"
                  >
                    Visit <FiExternalLink size={12} />
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {p.stats.map(s => (
                    <div key={s.label} className="bg-bg rounded-lg p-3 text-center border border-border">
                      <div className="text-lg font-bold" style={{ color: p.color }}>{s.value}</div>
                      <div className="text-[10px] text-muted mt-0.5 leading-tight">{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
