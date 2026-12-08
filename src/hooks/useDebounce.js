import { useEffect, useState } from 'react'
export default function useDebounce(v, ms = 150) {
  const [d, setD] = useState(v)
  useEffect(() => { const t = setTimeout(() => setD(v), ms); return () => clearTimeout(t) }, [v, ms])
  return d
}
