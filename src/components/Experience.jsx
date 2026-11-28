import { motion } from 'framer-motion'
import { HiLocationMarker, HiCalendar } from 'react-icons/hi'
import { useInView } from '../hooks/useInView'
import experience from '../data/experience'

function ExperienceCard({ item, index, inView }) {
  return (
    <motion.div
      className="relative rounded-2xl border border-border bg-card overflow-hidden
                 hover:border-accent/30 transition-all duration-300"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.15 }}
      style={{ background: 'linear-gradient(135deg, #191919 0%, #161616 100%)' }}
    >
      {/* Top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="p-7">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
          <div>
            {/* Company */}
            <p className="text-[11px] font-mono text-accent tracking-[0.15em] uppercase mb-2">
              {item.company}
            </p>
            {/* Role — primary heading */}
            <h3 className="text-xl font-semibold text-white leading-tight">
              {item.role}
            </h3>
          </div>

          {/* Meta badges */}
          <div className="flex flex-row sm:flex-col items-start gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-muted
                             border border-border/60 bg-bg/60 rounded-full px-3 py-1 whitespace-nowrap">
              <HiCalendar size={10} />
              {item.period}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted">
                <HiLocationMarker size={10} className="shrink-0" />
                {item.location}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-[1.8] mb-6">{item.desc}</p>

        {/* Skills acquired */}
        {item.skillsAcquired?.length > 0 && (
          <div>
            <p className="text-[10px] font-mono text-muted tracking-[0.2em] uppercase mb-3">
              Skills Acquired
            </p>
            <div className="flex flex-wrap gap-2">
              {item.skillsAcquired.map(skill => (
                <span key={skill} className="tech-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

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

          <div className="space-y-5">
            {experience.map((item, i) => (
              <ExperienceCard key={item.id} item={item} index={i} inView={inView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
