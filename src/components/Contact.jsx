import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiPhone, HiMail } from 'react-icons/hi'
import { FiGithub, FiLinkedin } from 'react-icons/fi'

const contactInfo = [
  { icon: <HiPhone size={18} />, label: 'Phone', value: '+91 8778917411', href: 'tel:+918778917411' },
  { icon: <HiMail size={18} />, label: 'Email', value: 'naveenkarthik4518@gmail.com', href: 'mailto:naveenkarthik4518@gmail.com' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/naveen-karthik-b-486a70333', href: 'https://www.linkedin.com/in/naveen-karthik-b-486a70333/' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/naveenkarthik', href: 'https://github.com/naveenkarthik' },
]

export default function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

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

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                I'm currently open to new opportunities. Whether you have a project in mind, a question, or just want to connect — my inbox is always open.
              </p>
              <div className="space-y-4">
                {contactInfo.map(c => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-accent group-hover:border-accent/50 transition-all duration-200">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted">{c.label}</p>
                      <p className="text-sm text-gray-300 group-hover:text-accent transition-colors duration-200">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', placeholder: 'Your Name', type: 'text' },
                { name: 'email', placeholder: 'Your Email', type: 'email' },
              ].map(f => (
                <input
                  key={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  required
                  value={form[f.name]}
                  onChange={e => setForm({ ...form, [f.name]: e.target.value })}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-accent/50 transition-colors duration-200"
                />
              ))}
              <textarea
                placeholder="Your Message"
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-accent/50 transition-colors duration-200 resize-none"
              />
              <button type="submit" className="btn-primary w-full">
                {sent ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
