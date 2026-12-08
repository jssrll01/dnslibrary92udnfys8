import { useMemo, useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import { dohQuery, dohBase, RCODES } from '../utils/doh.js'
import Counter from './Counter.jsx'
import CopyButton from './CopyButton.jsx'
import Empty from './Empty.jsx'
export default function LookupTool({ initial }) {
  const { list } = useApp()
  const cand = useMemo(() => list.filter(d => d.endpoints.doh.length), [list])
  const [id, setId] = useState(initial || ''), [dom, setDom] = useState('example.com'), [type, setType] = useState('A')
  const [busy, setBusy] = useState(false), [res, setRes] = useState(null), [err, setErr] = useState('')
  const d = cand.find(x => x.id === id) || cand[0]
  if (!d) return <Empty title="No DoH servers" text="None of the servers in the library provide a DoH endpoint." />
  const run = async () => {
    setBusy(true); setRes(null); setErr('')
    try { setRes(await dohQuery(dohBase(d), dom.trim() || 'example.com', type)) }
    catch (e) { setErr(e.name === 'AbortError' ? 'Timed out after 6 seconds.' : (e.message || 'Request failed') + '. Some servers block browser (CORS) requests.') }
    setBusy(false)
  }
  return (
    <div className="fadein">
      <select className="sel" value={d.id} onChange={e => setId(e.target.value)}>{cand.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      <label className="field" style={{ margin: '10px 0' }}><Search size={18} /><input value={dom} onChange={e => setDom(e.target.value)} placeholder="example.com" autoCapitalize="none" autoCorrect="off" /></label>
      <div className="seg" style={{ marginBottom: 12 }}>{['A', 'AAAA'].map(t => <button key={t} className={type === t ? 'on' : ''} onClick={() => setType(t)}>{t}</button>)}</div>
      <button className="btn block" disabled={busy} onClick={run}>{busy ? <Loader2 size={17} className="spin" /> : <Search size={17} />}{busy ? 'Looking up…' : 'Run lookup'}</button>
      {err && <p className="card fadein" style={{ marginTop: 12, color: 'var(--err)' }}>{err}</p>}
      {res && (
        <div className="card fadein" style={{ marginTop: 12 }}>
          <div className="row between"><div><div className="sub">Latency</div><div className="big"><Counter value={res.ms} suffix=" ms" /></div></div><span className="badge ok">{RCODES[res.rcode] || 'rcode ' + res.rcode}</span></div>
          {res.answers.length ? res.answers.map((a, i) => <div className="ep" key={i} style={{ marginTop: 8 }}><span className="badge info">{a.type}</span><span className="mono">{a.value}</span><span className="sub">{a.ttl}s</span>{a.value[0] !== '(' && <CopyButton text={a.value} />}</div>) : <p className="sub" style={{ marginTop: 8 }}>No answers returned.</p>}
        </div>
      )}
    </div>
  )
}
