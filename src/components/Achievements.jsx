import { motion } from 'framer-motion'
import { HiStar, HiLightningBolt, HiAcademicCap, HiBadgeCheck, HiExternalLink } from 'react-icons/hi'
import { useInView } from '../hooks/useInView'
import achievements from '../data/achievements'

const ICONS = {
  star:      <HiStar size={18} />,
  lightning: <HiLightningBolt size={18} />,
  trophy:    <HiAcademicCap size={18} />,
  medal:     <HiBadgeCheck size={18} />,
}

const tagColors = {
  Hackathon:         'text-accent border-accent/25 bg-accent/6',
  'Technical Event': 'text-blue-400 border-blue-500/20 bg-blue-500/8',
  Award:             'text-emerald-400 border-emerald-500/20 bg-emerald-500/8',
  Competition:       'text-purple-400 border-purple-500/20 bg-purple-500/8',
}
const defaultTag = 'text-muted border-border/60 bg-white/3'

function AchievementCard({ item, index, inView }) {
  const icon = ICONS[item.icon] ?? ICONS.star
  const tagClass = tagColors[item.tag] ?? defaultTag

  return (
    <motion.div
      className="group relative rounded-2xl border border-border flex flex-col h-full
                 overflow-hidden hover:border-accent/30 transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ background: 'linear-gradient(145deg, #191919 0%, #161616 100%)' }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px
                      bg-gradient-to-r from-transparent via-accent/30 to-transparent
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6 flex flex-col flex-1">
        {/* Icon + tag row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            {/* Icon circle */}
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20
                            flex items-center justify-center text-accent shrink-0">
              {icon}
            </div>
            <span className={`text-[9px] font-mono tracking-[0.15em] uppercase
                              px-2.5 py-1 rounded-full border ${tagClass}`}>
              {item.tag}
            </span>
          </div>
          {item.year && (
            <span className="text-[10px] font-mono text-muted shrink-0">{item.year}</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-semibold text-white leading-snug mb-1.5
                       group-hover:text-accent transition-colors duration-200">
          {item.title}
        </h3>

        {/* Organisation */}
        <p className="text-[11px] font-mono text-accent/80 mb-3">{item.org}</p>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-[1.75] flex-1">{item.desc}</p>

        {/* Optional link */}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted
                       hover:text-accent transition-colors duration-200 w-fit"
          >
            Learn more <HiExternalLink size={11} />
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  const [ref, inView] = useInView()

  return (
    <section id="achievements" className="bg-surface">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Milestones</p>
          <h2 className="section-title">Achievements</h2>
          <div className="section-divider" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item, i) => (
              <AchievementCard
                key={item.id}
                item={item}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
