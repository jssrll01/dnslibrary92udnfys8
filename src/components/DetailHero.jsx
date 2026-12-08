import { useNavigate } from 'react-router-dom'
import { Share2, Gauge, Wand2 } from 'lucide-react'
import Badge, { StatusBadge } from './Badge.jsx'
import CompareToggle from './CompareToggle.jsx'
import { openExplain } from '../utils/toast.js'
import { catInfo } from '../data/categories.js'
import { dnsText } from '../utils/format.js'
import { copyText } from '../utils/clipboard.js'
import { useApp } from '../store/AppContext.jsx'
export default function DetailHero({ d }) {
  const nav = useNavigate(), { setSelectedId } = useApp()
  const share = async () => {
    try { if (navigator.share) { await navigator.share({ title: d.name, text: dnsText(d), url: location.href }); return } } catch (e) { return }
    copyText(dnsText(d) + '\n' + location.href, 'Share text copied')
  }
  return (
    <div className="card">
      <div className="row wrap" style={{ gap: 6 }}>
        <StatusBadge d={d} />
        {d.category.map(c => <button key={c} className="badge info" onClick={() => openExplain({ title: c, body: catInfo(c) })}>{c}</button>)}
      </div>
      {d.description && <p className="mut" style={{ margin: '10px 0' }}>{d.description}</p>}
      <div className="row wrap" style={{ marginTop: 10 }}>
        <button className="btn sm" onClick={() => { setSelectedId(d.id); nav('/guides') }}><Wand2 size={15} />Use for setup</button>
        <button className="btn ghost sm" onClick={() => nav('/tools?dns=' + encodeURIComponent(d.id))}><Gauge size={15} />Test</button>
        <button className="btn ghost sm" onClick={share}><Share2 size={15} />Share</button>
        <CompareToggle id={d.id} />
      </div>
    </div>
  )
}
