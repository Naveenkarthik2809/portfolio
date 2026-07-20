import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'PlantShield AI',
    subtitle: 'Plant Disease Detection & Renewable Energy Forecasting',
    description:
      'An AI-powered platform that detects plant diseases from leaf images using deep learning (CNN/TensorFlow). Combined with an ML-based renewable energy forecasting system for solar and wind plants, integrating Groq-powered LLM insights, real-time weather data, JWT authentication, and automated schedule optimization for grid compliance.',
    tech: ['Python', 'Flask', 'scikit-learn', 'Groq API', 'React', 'Tailwind CSS', 'SQLite', 'JWT'],
    github: 'https://github.com/Naveenkarthik2809/plantshieldAI',
    featured: true,
  },
  {
    title: 'Adaptive AI Learning Companion',
    subtitle: 'Personalized AI Learning Assistant',
    description:
      'A personalized AI learning assistant built with React.js, TypeScript, and WebAssembly. Leverages RunAnywhere SDK and WebGPU for client-side AI inference, delivering adaptive learning experiences with zero server dependency.',
    tech: ['React.js', 'TypeScript', 'WebAssembly', 'WebGPU', 'Web Workers', 'Vercel'],
    github: 'https://github.com/Naveenkarthik2809/AI-Learning-Assistant',
    featured: true,
  },
  {
    title: 'SecureVote',
    subtitle: 'Digital Voting Platform',
    description:
      'A secure full-stack digital voting system with JWT-based authentication and role-based access control (Admin, Officer, Voter). Implemented Spring Boot REST APIs for election management, candidate registration, secure vote casting, and real-time result publishing.',
    tech: ['Spring Boot', 'React', 'JWT', 'REST APIs', 'MongoDB'],
    github: 'https://github.com/Naveenkarthik2809',
  },
  {
    title: 'Fitness Tracking App',
    subtitle: 'Full Stack Health & Wellness App',
    description:
      'A full-stack fitness tracking web application with secure authentication and personalized dashboards. Built with Express.js, MongoDB, JWT, and bcrypt. Features user registration/login, real-time fitness statistics, and profile management following MVC architecture.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Axios'],
    github: 'https://github.com/Naveenkarthik2809',
  },
  {
    title: 'E-Commerce Website',
    subtitle: 'Full Stack Shopping Platform',
    description:
      'A full-stack e-commerce platform with responsive UI design, secure user authentication, product catalog management, shopping cart functionality, and streamlined order processing workflow ensuring smooth navigation and optimized front-end performance.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Naveenkarthik2809',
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
