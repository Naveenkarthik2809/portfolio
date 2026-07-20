import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiBadgeCheck } from 'react-icons/hi'

const certs = [
  {
    title: 'Java Programming',
    issuer: 'Oracle',
    desc: 'Core Java fundamentals, OOP principles, exception handling, and collections framework.',
  },
  {
    title: 'Data Structures using C and C++',
    issuer: 'Udemy',
    desc: 'Comprehensive DSA course covering arrays, trees, graphs, dynamic programming, and complexity analysis.',
  },
  {
    title: 'Completion of C++ Training',
    issuer: 'IIT Bombay (NPTEL)',
    desc: 'Structured C++ programming, memory management, pointers, OOP, and systems-level programming concepts.',
  },
  {
    title: 'Completion of C Training',
    issuer: 'IIT Bombay (NPTEL)',
    desc: 'Structured C programming, memory management, pointers, and systems-level programming concepts.',
  },
  {
    title: 'SQL (Basic & Intermediate)',
    issuer: 'HackerRank',
    desc: 'Relational database design, complex queries, joins, aggregations, and query optimization.',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView()

  return (
    <section id="certifications">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <div className="section-divider" />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-5">
              {certs.map((c, i) => (
                <motion.div
                  key={c.title}
                  className="md:pl-12 relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {/* Dot */}
                  <div className="absolute left-2.5 top-6 w-3 h-3 rounded-full bg-accent border-2 border-bg hidden md:block" />

                  <div className="card group">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <HiBadgeCheck className="text-accent shrink-0" size={16} />
                          <h3 className="font-semibold text-white text-sm">{c.title}</h3>
                        </div>
                        <p className="text-xs font-mono text-accent mb-2">{c.issuer}</p>
                        <p className="text-gray-400 text-sm">{c.desc}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
