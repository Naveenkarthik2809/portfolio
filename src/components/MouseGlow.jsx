import { useEffect, useRef, useState } from 'react'

export default function MouseGlow() {
  const glowRef = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.innerWidth < 768) return

    setActive(true)
    const el = glowRef.current
    let cx = -600, cy = -600
    let rx = -600, ry = -600
    let raf

    const onMove = (e) => { cx = e.clientX; cy = e.clientY }
    window.addEventListener('mousemove', onMove, { passive: true })

    function tick() {
      rx += (cx - rx) * 0.08
      ry += (cy - ry) * 0.08
      if (el) el.style.transform = `translate(${rx - 300}px, ${ry - 300}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  if (!active) return null

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 4,
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,169,110,0.08) 0%, rgba(200,169,110,0.04) 35%, transparent 65%)',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  )
}
