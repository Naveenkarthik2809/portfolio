import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import skillGroups from '../data/skills'

const categoryIcons = {
  'Languages': '{ }',
  'Technologies / Frameworks': '</> ',
  'Database': '⌗',
  'Tools & DevOps': '⚙',
  'Core Concepts': '◈',
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">What I Know</p>
          <h2 className="section-title">Skills</h2>
          <div className="section-divider" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                className="group relative rounded-2xl border border-border bg-card p-6 overflow-hidden
                           hover:border-accent/30 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: gi * 0.07 }}
                style={{ background: 'linear-gradient(145deg, #191919 0%, #161616 100%)' }}
              >
                {/* Background monogram */}
                <span
                  className="absolute top-3 right-4 font-mono text-[2.5rem] font-bold leading-none
                             text-white/[0.03] select-none pointer-events-none"
                  aria-hidden="true"
                >
                  {categoryIcons[group.category] ?? '#'}
                </span>

                {/* Header */}
                <div className="mb-5">
                  <h3 className="text-[11px] font-mono text-accent tracking-[0.18em] uppercase">
                    {group.category}
                  </h3>
                  <div className="mt-2 w-6 h-px bg-accent/40" />
                </div>

                {/* Pills */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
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
