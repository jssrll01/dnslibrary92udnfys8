import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
export default function PageHeader({ title, sub, back, children }) {
  const nav = useNavigate()
  return (
    <div className="hdr">
      {back && <button className="icon-btn" onClick={() => nav(-1)} aria-label="Back"><ArrowLeft size={18} /></button>}
      <div className="grow"><h1>{title}</h1>{sub && <div className="sub">{sub}</div>}</div>
      {children}
    </div>
  )
}
