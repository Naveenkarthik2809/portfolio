import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillGroups = [
  {
    category: 'Languages',
    skills: ['C', 'C++', 'Java', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    skills: ['ReactJS', 'Responsive UI', 'Tailwind CSS', 'JavaScript'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Database',
    skills: ['MongoDB', 'SQL', 'Mongoose'],
  },
  {
    category: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Postman', 'AWS', 'Vercel'],
  },
  {
    category: 'Concepts',
    skills: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'OS'],
  },
]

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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                className="card group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
              >
                <h3 className="text-xs font-mono text-accent tracking-widest uppercase mb-4">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-subtle text-gray-300 text-xs rounded-md border border-border hover:border-accent/50 hover:text-accent transition-all duration-200 cursor-default"
                    >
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
