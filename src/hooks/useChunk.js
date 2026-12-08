import { useEffect, useRef, useState } from 'react'
export default function useChunk(len, step = 20, key = '') {
  const [n, setN] = useState(step), ref = useRef(null)
  useEffect(() => { setN(step) }, [key, step])
  useEffect(() => {
    const el = ref.current
    if (!el || n >= len || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(e => { if (e[0].isIntersecting) setN(x => x + step) }, { rootMargin: '500px' })
    io.observe(el)
    return () => io.disconnect()
  }, [n, len, step])
  return [Math.min(n, len), ref]
}
