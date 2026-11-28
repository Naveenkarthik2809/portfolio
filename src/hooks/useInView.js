import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.15, triggerOnce: true }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (options.triggerOnce) observer.unobserve(el)
      }
    }, { threshold: options.threshold })
    observer.observe(el)
    return () => observer.disconnect()
    // options is an object literal passed at call site — stable across renders
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [ref, inView]
}
