import { useEffect, useRef, useState } from 'react'
export default function Reveal({ children, delay = 0, className = '' }) {
  const r = useRef(null), [on, setOn] = useState(false)
  useEffect(() => {
    const el = r.current
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { rootMargin: '0px 0px -30px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={r} className={'reveal ' + (on ? 'in ' : '') + className} style={{ transitionDelay: delay + 'ms' }}>{children}</div>
}
