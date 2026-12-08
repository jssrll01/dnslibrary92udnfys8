import { useMemo } from 'react'
import { useApp } from '../store/AppContext.jsx'
import { CopyPill } from './CopyButton.jsx'
import { allText } from '../utils/format.js'
export default function DnsPicker() {
  const { list, selected, setSelectedId } = useApp()
  const sorted = useMemo(() => [...list].sort((a, b) => a.name.localeCompare(b.name)), [list])
  if (!selected) return <p className="sub">Loading servers…</p>
  return (
    <div className="card" style={{ marginBottom: 14 }}>
      <div className="sub" style={{ marginBottom: 6 }}>DNS to set up</div>
      <select className="sel" value={selected.id} onChange={e => setSelectedId(e.target.value)}>
        {sorted.map(d => <option key={d.id} value={d.id}>{d.name} — {d.provider}</option>)}
      </select>
      <div style={{ marginTop: 10 }}><CopyPill text={allText(selected)} label="All values copied">Copy all values</CopyPill></div>
    </div>
  )
}
