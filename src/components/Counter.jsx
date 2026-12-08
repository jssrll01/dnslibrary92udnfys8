import { useEffect, useRef, useState } from 'react'
export default function Counter({ value = 0, suffix = '', dur = 600 }) {
  const [v, setV] = useState(0), from = useRef(0)
  useEffect(() => {
    let raf, t0
    const a = from.current, b = Number(value) || 0
    const step = t => {
      if (t0 == null) t0 = t
      const p = Math.min(1, (t - t0) / dur), n = a + (b - a) * (1 - Math.pow(1 - p, 3))
      setV(n); from.current = n
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value, dur])
  return <>{Math.round(v)}{suffix}</>
}
