import { useState, useCallback } from 'react'
const P = 'dnslib:'
export default function useLocalStorage(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(P + key); return s == null ? init : JSON.parse(s) } catch (e) { return init }
  })
  const set = useCallback(n => {
    setV(p => {
      const x = typeof n === 'function' ? n(p) : n
      try { localStorage.setItem(P + key, JSON.stringify(x)) } catch (e) {}
      return x
    })
  }, [key])
  return [v, set]
}
