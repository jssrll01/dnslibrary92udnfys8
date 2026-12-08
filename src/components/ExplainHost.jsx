import { useEffect, useState } from 'react'
import Sheet from './Sheet.jsx'
import { FEATURES } from '../data/features.js'
export default function ExplainHost() {
  const [x, setX] = useState(null), [open, setOpen] = useState(false)
  useEffect(() => {
    const on = e => {
      const k = e.detail, F = typeof k === 'string' && FEATURES[k]
      setX(typeof k === 'string' ? (F ? { title: F.label, body: F.long, tip: F.tip } : { title: k, body: '' }) : k)
      setOpen(true)
    }
    window.addEventListener('dns-explain', on)
    return () => window.removeEventListener('dns-explain', on)
  }, [])
  return (
    <Sheet open={open} onClose={() => setOpen(false)} title={x && x.title}>
      {x && <><p className="mut">{x.body}</p>{x.tip && <p className="card" style={{ marginTop: 12 }}><b>Tip: </b>{x.tip}</p>}</>}
    </Sheet>
  )
}
