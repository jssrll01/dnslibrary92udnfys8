import { useEffect, useState } from 'react'
import { Check, AlertTriangle } from 'lucide-react'
export default function ToastHost() {
  const [list, setList] = useState([])
  useEffect(() => {
    const on = e => {
      const t = e.detail
      setList(l => [...l.slice(-2), t])
      setTimeout(() => setList(l => l.filter(x => x.id !== t.id)), 1900)
    }
    window.addEventListener('dns-toast', on)
    return () => window.removeEventListener('dns-toast', on)
  }, [])
  return (
    <div className="toasts" aria-live="polite">
      {list.map(t => <div key={t.id} className={'toast ' + t.kind}>{t.kind === 'err' ? <AlertTriangle size={16} /> : <Check size={16} />}{t.msg}</div>)}
    </div>
  )
}
