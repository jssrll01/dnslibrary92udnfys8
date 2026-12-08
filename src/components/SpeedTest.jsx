import { useMemo, useState } from 'react'
import { Plus, X, Play, Loader2 } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import { dohQuery, dohBase } from '../utils/doh.js'
import { featured } from '../utils/recommend.js'
import PickerSheet from './PickerSheet.jsx'
import Badge from './Badge.jsx'
const DOMAINS = ['example.com', 'wikipedia.org', 'github.com', 'cloudflare.com']
export default function SpeedTest() {
  const { list, byId, compare, favorites } = useApp()
  const cand = useMemo(() => list.filter(d => d.endpoints.doh.length), [list])
  const [ids, setIds] = useState(() => {
    const pref = [...compare, ...favorites].filter(i => cand.some(d => d.id === i))
    return (pref.length ? pref : featured(cand).map(d => d.id)).slice(0, 4)
  })
  const [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [out, setOut] = useState({})
  const toggle = id => setIds(a => (a.includes(id) ? a.filter(x => x !== id) : a.length >= 6 ? a : [...a, id]))
  const run = async () => {
    setBusy(true); setOut({})
    for (const id of ids) {
      const d = byId.get(id), t = []
      for (const dom of DOMAINS) {
        try { const r = await dohQuery(dohBase(d), dom, 'A', 5000); t.push(r.ms) } catch (e) {}
      }
      const s = t.slice(1).sort((a, b) => a - b)
      setOut(o => ({ ...o, [id]: s.length ? s[Math.floor(s.length / 2)] : -1 }))
    }
    setBusy(false)
  }
  const done = Object.entries(out).filter(([, v]) => v > 0)
  const max = Math.max(...done.map(([, v]) => v), 1), best = done.length ? done.reduce((a, b) => (a[1] < b[1] ? a : b))[0] : ''
  return (
    <div className="fadein">
      <p className="sub" style={{ marginBottom: 10 }}>Measures DoH response time from your device (median of 3 lookups; the first one warms the connection).</p>
      <div className="chips wrap">
        {ids.map(id => <span key={id} className="chip on">{byId.get(id).name}<button onClick={() => toggle(id)} aria-label="Remove"><X size={13} /></button></span>)}
        {ids.length < 6 && <button className="chip" onClick={() => setOpen(true)}><Plus size={14} />Add</button>}
      </div>
      <button className="btn block" style={{ margin: '10px 0 14px' }} disabled={busy || !ids.length} onClick={run}>{busy ? <Loader2 size={17} className="spin" /> : <Play size={17} />}{busy ? 'Testing…' : 'Start speed test'}</button>
      {ids.map(id => {
        const v = out[id], d = byId.get(id)
        return (
          <div className="bar-r" key={id}>
            <span>{d.name}</span>
            <div className="bar">{v > 0 && <i style={{ '--s': v / max }} />}</div>
            <span>{v == null ? (busy ? '…' : '–') : v < 0 ? 'fail' : Math.round(v) + 'ms'}</span>
          </div>
        )
      })}
      {best && <p style={{ marginTop: 10 }}><Badge tone="ok">Fastest</Badge> <b>{byId.get(best).name}</b> at {Math.round(out[best])} ms</p>}
      <PickerSheet open={open} onClose={() => setOpen(false)} list={cand} selected={ids} onToggle={toggle} title="Add DoH server" />
    </div>
  )
}
