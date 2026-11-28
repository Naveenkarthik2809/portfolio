import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { useInView } from '../hooks/useInView'
import projects from '../data/projects'

function ProjectCard({ project, index, inView }) {
  const isFeatured = project.featured

  return (
    <motion.div
      className={`group relative rounded-2xl border flex flex-col h-full overflow-hidden
                  transition-all duration-300
                  ${isFeatured
                    ? 'border-accent/20 hover:border-accent/50'
                    : 'border-border hover:border-accent/25'
                  }`}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.09 }}
      style={{
        background: isFeatured
          ? 'linear-gradient(145deg, #1c1a16 0%, #161616 60%)'
          : 'linear-gradient(145deg, #191919 0%, #161616 100%)',
        boxShadow: isFeatured
          ? '0 0 0 1px rgba(200,169,110,0.06), inset 0 1px 0 rgba(200,169,110,0.06)'
          : 'none',
      }}
    >
      {/* Top accent line for featured */}
      {isFeatured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      )}

      <div className="p-7 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-[17px] font-semibold text-white leading-snug mb-1
                           group-hover:text-accent transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-[11px] font-mono text-muted truncate">{project.subtitle}</p>
          </div>
          {isFeatured && (
            <span className="shrink-0 text-[9px] font-mono font-medium text-accent
                             border border-accent/30 bg-accent/5 px-2 py-1 rounded-full tracking-widest uppercase">
              Featured
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-[1.75] flex-1 mb-5">
          {project.desc}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* Links — pinned to card bottom */}
        <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted
                         hover:text-accent transition-colors duration-200"
              aria-label={`GitHub — ${project.title}`}
            >
              <FiGithub size={14} /> View Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted
                         hover:text-accent transition-colors duration-200"
              aria-label={`Live — ${project.title}`}
            >
              <FiExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView()

  // Split: featured first, then rest
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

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

          {/* Featured row */}
          {featured.length > 0 && (
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              {featured.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} inView={inView} />
              ))}
            </div>
          )}

          {/* Rest */}
          {rest.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rest.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={featured.length + i} inView={inView} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
