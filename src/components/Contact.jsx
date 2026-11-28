import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiPhone, HiMail, HiDownload } from 'react-icons/hi'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import TechIllustrations from './TechIllustrations'

const RESUME_PATH = '/images/Naveen_Karthik_resume_nov26.pdf'

const contactInfo = [
  {
    icon: <HiPhone size={16} />,
    label: 'Phone',
    value: '+91 87789 17511',
    href: 'tel:+918778917511',
  },
  {
    icon: <HiMail size={16} />,
    label: 'Email',
    value: 'naveenkarthik4518@gmail.com',
    href: 'mailto:naveenkarthik4518@gmail.com',
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contact" className="bg-surface">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Get In Touch</p>
          <h2 className="section-title">Contact</h2>
          <div className="section-divider" />

          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* Left — info */}
            <div>
              <p className="text-[15px] text-gray-400 leading-[1.8] mb-10 max-w-sm font-light">
                I'm currently open to software engineering internships, full-time
                opportunities, and collaborations. Feel free to reach out — I'd love to connect.
              </p>

              {/* Contact rows */}
              <div className="space-y-3 mb-10">
                {contactInfo.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center gap-4 group rounded-xl p-3 -mx-3
                               hover:bg-white/[0.03] transition-colors duration-200"
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                    aria-label={`${c.label}: ${c.value}`}
                  >
                    {/* Icon box */}
                    <div className="w-9 h-9 rounded-lg bg-card border border-border/80
                                    flex items-center justify-center text-accent shrink-0
                                    group-hover:border-accent/40 group-hover:bg-accent/5
                                    transition-all duration-200">
                      {c.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-muted tracking-widest uppercase mb-0.5">
                        {c.label}
                      </p>
                      <p className="text-sm text-gray-300 group-hover:text-accent
                                   transition-colors duration-200 truncate">
                        {c.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* CTA row */}
              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.45 }}
              >
                <a href="mailto:naveenkarthik4518@gmail.com" className="btn-primary">
                  <HiMail size={14} />
                  Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/naveen-karthik-b-486a70333/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <FiLinkedin size={14} />
                  LinkedIn
                </a>
                <a
                  href={RESUME_PATH}
                  download="Naveen_Karthik_Resume.pdf"
                  className="btn-outline"
                >
                  <HiDownload size={14} />
                  Resume
                </a>
              </motion.div>
            </div>

            {/* Right — illustration */}
            <motion.div
              className="hidden md:flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              aria-hidden="true"
            >
              <div className="relative w-full max-w-sm rounded-2xl border border-border/40 p-8
                              overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, #191919 0%, #141414 100%)',
                  boxShadow: 'inset 0 1px 0 rgba(200,169,110,0.05)',
                }}>
                <div className="absolute top-0 left-0 right-0 h-px
                                bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
                <TechIllustrations />
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
