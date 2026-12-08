import { ChevronRight } from 'lucide-react'
import { GUIDES } from '../data/guides.js'
import { detectDevice } from '../utils/device.js'
import { useApp } from '../store/AppContext.jsx'
import Badge from './Badge.jsx'
export default function GuideList({ onOpen }) {
  const { checklist } = useApp(), dev = detectDevice()
  const gs = [...GUIDES].sort((a, b) => (b.id === dev) - (a.id === dev))
  return (
    <div className="list stagger">
      {gs.map((g, i) => {
        const done = (checklist[g.id] || []).length, p = done / g.steps.length, I = g.icon
        return (
          <button key={g.id} className="card press tile" style={{ '--i': i }} onClick={() => onOpen(g.id)}>
            <span className="ti"><I size={20} /></span>
            <span className="grow">
              <b>{g.title}</b> {g.id === dev && <Badge tone="ok">Your device</Badge>}
              <div className="sub">{g.sub}</div>
              <div className="prog" style={{ marginTop: 6 }}><i style={{ '--s': p }} /></div>
            </span>
            <ChevronRight size={18} className="mut" />
          </button>
        )
      })}
    </div>
  )
}
