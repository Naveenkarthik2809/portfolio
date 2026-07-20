import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiStar, HiLightningBolt } from 'react-icons/hi'

const achievements = [
  {
    icon: <HiStar size={24} />,
    title: 'FixForward — HYRUP Hackathon Finalist',
    org: 'HYRUP',
    desc: 'Selected as a finalist in the FixForward hackathon organized by HYRUP, competing with an innovative tech solution among teams from across the country.',
    tag: 'Hackathon',
  },
  {
    icon: <HiStar size={24} />,
    title: 'Hackanova Finalist',
    org: 'PSG College of Technology',
    desc: 'Selected as a finalist in Hackanova, a prestigious national-level hackathon hosted by PSG Tech, competing among hundreds of teams with an innovative tech solution.',
    tag: 'Hackathon',
  },
  {
    icon: <HiLightningBolt size={24} />,
    title: 'Astronova Participant',
    org: 'Coimbatore Institute of Technology',
    desc: 'Participated in Astronova, a competitive technical event at CIT, showcasing problem-solving skills and technical expertise in a high-pressure environment.',
    tag: 'Technical Event',
  },
]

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

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                className="card group relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-accent rounded-l-xl" />
                <div className="pl-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-accent">{a.icon}</div>
                    <span className="text-[10px] font-mono text-muted border border-border px-2 py-0.5 rounded">
                      {a.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent transition-colors duration-200">
                    {a.title}
                  </h3>
                  <p className="text-xs font-mono text-accent mb-3">{a.org}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
