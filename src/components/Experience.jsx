import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const internships = [
  {
    company: 'Msquare Technologies INS',
    role: 'AI Data Pipeline Intern',
    period: '2026',
    description:
      'Contributed to the development of an enterprise AI-powered no-code data pipeline platform by implementing new features, enhancing existing functionalities, debugging production issues, and improving workflow execution. Worked across frontend and backend modules, integrated REST APIs, optimized database interactions, and collaborated using Git-based development workflows in an agile environment.',
    skillsAcquired: [
      'ETL Pipelines',
      'Data Transformation',
      'Data Migration',
      'Pipeline Debugging',
      'FastAPI',
      'REST API Development',
      'API Integration',
      'Git',
      'GitHub',
      'Docker',
      'PostgreSQL',
      'SQL',
      'Snowflake',
    ],
  },
  {
    company: 'AptitudeGuru Hem',
    role: 'Full Stack Developer Intern',
    period: '2025',
    description:
      'Developed a full-stack fitness tracking web application with secure authentication and personalized dashboards. Built a RESTful backend using Express.js and MongoDB with JWT authentication and bcrypt encryption. Created a responsive React frontend with Vite, React Router, and Axios. Features include user registration/login, real-time fitness statistics, and profile management following MVC architecture.',
    skillsAcquired: [
      'ReactJS (Vite)',
      'React Router',
      'Axios',
      'Responsive UI Development',
      'Node.js',
      'Express.js',
      'REST APIs',
      'MVC Architecture',
      'JWT',
      'MongoDB',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Work Experience</p>
          <h2 className="section-title">Internships</h2>
          <div className="section-divider" />

          <div className="space-y-6">
            {internships.map((item, i) => (
              <motion.div
                key={item.company}
                className="card group relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-accent rounded-l-xl" />
                <div className="pl-4">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors duration-200">
                        {item.role}
                      </h3>
                      <p className="text-xs font-mono text-accent mt-0.5">{item.company}</p>
                    </div>
                    <span className="text-[10px] font-mono text-muted border border-border px-2 py-0.5 rounded shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>

                  <div>
                    <p className="text-[10px] font-mono text-accent tracking-widest uppercase mb-2">Skills Acquired</p>
                    <div className="flex flex-wrap gap-2">
                      {item.skillsAcquired.map(skill => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-bg border border-border rounded text-[11px] text-gray-400 hover:border-accent/50 hover:text-accent transition-all duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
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
