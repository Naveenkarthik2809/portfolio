import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'PlantShield AI',
    subtitle: 'Renewable Energy Forecasting',
    description:
      'An AI-powered platform that detects plant diseases from leaf images using deep learning models, combined with renewable energy forecasting to optimize agricultural sustainability.',
    tech: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/naveenkarthik',
    featured: true,
  },
  {
    title: 'SecureVote',
    subtitle: 'Digital Voting Platform',
    description:
      'A tamper-proof digital voting system with end-to-end encryption, real-time result tracking, and multi-factor authentication ensuring election integrity.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/naveenkarthik',
    featured: true,
  },
  {
    title: 'E-Commerce Website',
    subtitle: 'Full Stack Shopping Platform',
    description:
      'A fully functional e-commerce platform with product catalog, cart management, secure checkout, order tracking, and an admin dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    github: 'https://github.com/naveenkarthik',
  },
  {
    title: 'Fitness Tracking App',
    subtitle: 'Health & Wellness Web App',
    description:
      'A responsive fitness tracker that logs workouts, tracks progress with visual charts, sets goals, and provides personalized exercise recommendations.',
    tech: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'REST API'],
    github: 'https://github.com/naveenkarthik',
  },
]

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="projects" className="bg-surface">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">What I've Built</p>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider" />

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                className="card group flex flex-col h-full relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {p.featured && (
                  <span className="absolute top-4 right-4 text-[10px] font-mono text-accent border border-accent/30 px-2 py-0.5 rounded">
                    Featured
                  </span>
                )}

                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors duration-200">
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted font-mono mt-0.5">{p.subtitle}</p>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map(t => (
                    <span key={t} className="text-[11px] px-2 py-1 bg-bg border border-border rounded text-gray-400">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors duration-200"
                  >
                    <FiGithub size={15} /> GitHub
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
