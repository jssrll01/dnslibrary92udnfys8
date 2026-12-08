import Sheet from './Sheet.jsx'
import { FILTER_DEFS } from '../utils/filters.js'
import { useApp } from '../store/AppContext.jsx'
export default function FilterSheet({ open, onClose, f, set, reset }) {
  const { providers } = useApp()
  return (
    <Sheet open={open} onClose={onClose} title="Filters & sort">
      <div className="sub" style={{ marginBottom: 6 }}>Must have</div>
      <div className="chips wrap">
        {FILTER_DEFS.map(([k, l]) => <button key={k} className={'chip' + (f[k] ? ' on' : '')} onClick={() => set({ [k]: !f[k] })}>{l}</button>)}
      </div>
      <div className="sub" style={{ margin: '14px 0 6px' }}>Provider</div>
      <select className="sel" value={f.provider} onChange={e => set({ provider: e.target.value })}>
        <option value="">All providers</option>
        {providers.map(p => <option key={p} value={p}>{p}</option>)}
      </select>
      <div className="sub" style={{ margin: '14px 0 6px' }}>Sort by</div>
      <div className="seg">
        {[['az', 'A–Z'], ['provider', 'Provider'], ['features', 'Most features']].map(([k, l]) => <button key={k} className={f.sort === k ? 'on' : ''} onClick={() => set({ sort: k })}>{l}</button>)}
      </div>
      <div className="row" style={{ marginTop: 18 }}>
        <button className="btn ghost grow" onClick={reset}>Reset</button>
        <button className="btn grow" onClick={onClose}>Done</button>
      </div>
    </Sheet>
  )
}
