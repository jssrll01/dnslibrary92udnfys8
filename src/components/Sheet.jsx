import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
export default function Sheet({ open, onClose, title, children }) {
  const [m, setM] = useState(open), [c, setC] = useState(false)
  useEffect(() => {
    if (open) { setM(true); setC(false) }
    else if (m) { setC(true); const t = setTimeout(() => { setM(false); setC(false) }, 220); return () => clearTimeout(t) }
  }, [open])
  if (!m) return null
  return createPortal(
    <div className={'sheet-wrap' + (c ? ' out' : '')} onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="grab" />
        {title && <div className="sheet-h"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button></div>}
        <div className="sheet-b">{children}</div>
      </div>
    </div>, document.body)
}
