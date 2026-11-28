import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { label: 'Projects Built', value: '6+', sub: 'Production-grade' },
  { label: 'Certifications', value: '9+', sub: 'From top platforms' },
  { label: 'LeetCode Solved', value: '370+', sub: 'Problems' },
  { label: 'Hackathons', value: '3+', sub: 'National finalist' },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="bg-surface">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Who I Am</p>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />

          <div className="grid md:grid-cols-[1fr_340px] gap-16 items-start">
            {/* Text column */}
            <div className="space-y-5 text-[15px] text-gray-400 leading-[1.8]">
              <p>
                I'm a passionate{' '}
                <span className="text-white font-medium">Full Stack Developer</span> with
                hands-on experience building production-grade web applications using{' '}
                <span className="text-accent">React, Node.js, and MongoDB</span>. I thrive at
                the intersection of clean UI and robust backend architecture.
              </p>
              <p>
                My interest in{' '}
                <span className="text-white font-medium">AI/ML</span> drives me to integrate
                intelligent features into real-world applications — from plant disease detection
                systems to secure digital voting platforms powered by modern algorithms.
              </p>
              <p>
                I hold a strong foundation in{' '}
                <span className="text-accent">
                  Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS, and
                  Computer Networks
                </span>{' '}
                — enabling me to write efficient, maintainable, and scalable code.
              </p>
              <p>
                I'm always learning, always building, and always looking for the next challenge
                that pushes the boundaries of what's possible.
              </p>
            </div>

            {/* Stats column */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 flex flex-col gap-1 group hover:border-accent/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                  style={{
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #161616 100%)',
                    boxShadow: 'inset 0 1px 0 rgba(200,169,110,0.05)',
                  }}
                >
                  <span className="text-3xl font-bold text-accent tracking-tight leading-none">
                    {s.value}
                  </span>
                  <span className="text-[11px] font-semibold text-white/80 leading-tight">
                    {s.label}
                  </span>
                  <span className="text-[10px] text-muted leading-tight">{s.sub}</span>
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'radial-gradient(circle at top right, rgba(200,169,110,0.08), transparent 70%)' }} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
