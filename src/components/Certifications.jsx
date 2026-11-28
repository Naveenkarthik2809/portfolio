import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiDownload, HiZoomIn } from 'react-icons/hi'
import { useInView } from '../hooks/useInView'
import certifications from '../data/certifications'

/* ── Category badge colour map ─────────────────────────────────────── */
const categoryColors = {
  Cloud:        'text-blue-400 border-blue-500/20 bg-blue-500/8',
  Programming:  'text-emerald-400 border-emerald-500/20 bg-emerald-500/8',
  Database:     'text-purple-400 border-purple-500/20 bg-purple-500/8',
  DSA:          'text-orange-400 border-orange-500/20 bg-orange-500/8',
  Architecture: 'text-pink-400 border-pink-500/20 bg-pink-500/8',
  Management:   'text-accent border-accent/20 bg-accent/8',
}
const defaultCategoryColor = 'text-accent border-accent/20 bg-accent/8'

/* ── Certificate Card ──────────────────────────────────────────────── */
function CertCard({ cert, index, inView, onOpen }) {
  const colorClass = categoryColors[cert.category] ?? defaultCategoryColor

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative rounded-2xl border border-border bg-card flex flex-col
                 cursor-pointer overflow-hidden
                 hover:border-accent/30 transition-all duration-300
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      onClick={() => onOpen(cert)}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onOpen(cert)}
      tabIndex={0}
      role="button"
      aria-label={`View certificate: ${cert.title}`}
      style={{ background: 'linear-gradient(145deg, #191919 0%, #161616 100%)' }}
    >
      {/* Image area */}
      <div
        className="relative w-full overflow-hidden bg-bg/60 border-b border-border"
        style={{ aspectRatio: '4/3' }}
      >
        <img
          src={cert.image}
          alt={`${cert.title} certificate`}
          className="w-full h-full object-contain p-3
                     transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100
                        transition-opacity duration-250 flex items-center justify-center">
          <div className="flex items-center gap-1.5 bg-bg/90 border border-accent/30
                          rounded-full px-4 py-2 text-accent text-xs font-medium tracking-wide">
            <HiZoomIn size={14} />
            View
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <span className={`self-start text-[9px] font-mono tracking-[0.15em] uppercase
                          px-2.5 py-1 rounded-full border ${colorClass}`}>
          {cert.category}
        </span>

        <h3 className="text-sm font-semibold text-white leading-snug
                       group-hover:text-accent transition-colors duration-200">
          {cert.title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-1">
          <p className="text-[11px] font-mono text-accent/80">{cert.issuer}</p>
          {cert.year && (
            <p className="text-[10px] text-muted font-mono">{cert.year}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Modal ─────────────────────────────────────────────────────────── */
function CertModal({ cert, onClose }) {
  const colorClass = categoryColors[cert.category] ?? defaultCategoryColor

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = cert.download
    link.download = cert.download.split('/').pop()
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        className="relative z-10 w-full max-w-2xl max-h-[92vh] flex flex-col
                   rounded-2xl border border-border/80 overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #1e1e1e 0%, #161616 100%)',
          boxShadow: '0 0 0 1px rgba(200,169,110,0.08), 0 32px 80px rgba(0,0,0,0.8)',
        }}
        initial={{ scale: 0.94, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 24 }}
        transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className={`text-[9px] font-mono tracking-[0.15em] uppercase
                              px-2.5 py-1 rounded-full border shrink-0 ${colorClass}`}>
              {cert.category}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white truncate">{cert.title}</h3>
              <p className="text-[11px] font-mono text-accent/80">{cert.issuer} · {cert.year}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-4 shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                       text-muted hover:text-white hover:bg-white/8 transition-all duration-200"
            aria-label="Close certificate viewer"
          >
            <HiX size={18} />
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 overflow-y-auto flex items-center justify-center p-6 bg-bg/30">
          <motion.img
            src={cert.image}
            alt={`${cert.title} certificate`}
            className="max-w-full max-h-[55vh] object-contain rounded-xl"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.6)' }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          />
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border/60 shrink-0
                        flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          {cert.desc && (
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">{cert.desc}</p>
          )}
          <button
            onClick={handleDownload}
            className="btn-primary shrink-0"
          >
            <HiDownload size={14} />
            Download
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Main Section ──────────────────────────────────────────────────── */
export default function Certifications() {
  const [ref, inView] = useInView()
  const [selected, setSelected] = useState(null)

  const handleOpen = useCallback(cert => setSelected(cert), [])
  const handleClose = useCallback(() => setSelected(null), [])

  return (
    <section id="certifications">
      <div className="section-wrapper">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <div className="section-divider" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <CertCard
                key={cert.id}
                cert={cert}
                index={i}
                inView={inView}
                onOpen={handleOpen}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <CertModal cert={selected} onClose={handleClose} />}
      </AnimatePresence>
    </section>
  )
}
