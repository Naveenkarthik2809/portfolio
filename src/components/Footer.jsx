import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const socials = [
  { icon: <FiGithub size={16} />, href: 'https://github.com/Naveenkarthik2809' },
  { icon: <FiLinkedin size={16} />, href: 'https://www.linkedin.com/in/naveen-karthik-b-486a70333/' },
  { icon: <FiMail size={16} />, href: 'mailto:naveenkarthik4518@gmail.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-accent text-sm">NK.</span>
        <p className="text-muted text-xs">© {new Date().getFullYear()} Naveen Karthik B. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors duration-200"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
