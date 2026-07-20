import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiPhone, HiMail, HiDownload } from 'react-icons/hi'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import TechIllustrations from './TechIllustrations'

const contactInfo = [
  { icon: <HiPhone size={18} />, label: 'Phone', value: '+91 8778917511', href: 'tel:+918778917511' },
  { icon: <HiMail size={18} />, label: 'Email', value: 'naveenkarthik4518@gmail.com', href: 'mailto:naveenkarthik4518@gmail.com' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/naveen-karthik-b-486a70333', href: 'https://www.linkedin.com/in/naveen-karthik-b-486a70333/' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/Naveenkarthik2809', href: 'https://github.com/Naveenkarthik2809' },
  { icon: <HiDownload size={18} />, label: 'Resume', value: 'Download latest resume', href: 'https://drive.google.com/drive/folders/1hoOZzWe_wgC1PxoR_V1PHNlacpL2BECj?usp=sharing' },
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

          <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-400 mb-10 leading-relaxed">
              I'm currently open to software engineering internships, full-time opportunities, and collaborations. Feel free to reach out through email or LinkedIn — I'd be happy to connect.
            </p>

            <div className="space-y-4 mb-12">
              {contactInfo.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-accent group-hover:border-accent/50 group-hover:bg-accent/5 transition-all duration-200">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted">{c.label}</p>
                    <p className="text-sm text-gray-300 group-hover:text-accent transition-colors duration-200">{c.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <a href="mailto:naveenkarthik4518@gmail.com" className="btn-primary flex items-center gap-2">
                <HiMail size={15} /> Email Me
              </a>
              <a href="https://www.linkedin.com/in/naveen-karthik-b-486a70333/" target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2">
                <FiLinkedin size={15} /> Connect on LinkedIn
              </a>
              <a href="https://drive.google.com/drive/folders/1hoOZzWe_wgC1PxoR_V1PHNlacpL2BECj?usp=sharing" target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2">
                <HiDownload size={15} /> Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right side — illustrations */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <TechIllustrations />
          </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
