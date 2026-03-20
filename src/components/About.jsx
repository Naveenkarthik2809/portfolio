import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { label: 'Projects Built', value: '10+' },
  { label: 'Certifications', value: '4+' },
  { label: 'LeetCode Solved', value: '200+' },
  { label: 'Hackathons', value: '2+' },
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

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm a passionate <span className="text-white font-medium">Full Stack Developer</span> with hands-on experience building production-grade web applications using <span className="text-accent">React, Node.js, and MongoDB</span>. I thrive at the intersection of clean UI and robust backend architecture.
              </p>
              <p>
                My interest in <span className="text-white font-medium">AI/ML</span> drives me to integrate intelligent features into real-world applications — from plant disease detection systems to secure digital voting platforms powered by modern algorithms.
              </p>
              <p>
                I hold a strong foundation in <span className="text-accent">Data Structures & Algorithms, Object-Oriented Programming, DBMS, and Computer Networks</span> — enabling me to write efficient, maintainable, and scalable code.
              </p>
              <p>
                I'm always learning, always building, and always looking for the next challenge that pushes the boundaries of what's possible.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="card text-center"
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="text-3xl font-bold text-accent mb-1">{s.value}</div>
                  <div className="text-gray-500 text-sm">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
