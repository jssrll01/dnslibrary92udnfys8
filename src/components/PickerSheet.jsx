import { useMemo, useState } from 'react'
import { Search, Check } from 'lucide-react'
import Sheet from './Sheet.jsx'
import { searchList } from '../utils/search.js'
export default function PickerSheet({ open, onClose, list, selected, onToggle, title = 'Choose DNS' }) {
  const [q, setQ] = useState('')
  const items = useMemo(() => searchList(list, q).slice(0, 40), [list, q])
  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <label className="field"><Search size={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search…" /></label>
      <div className="list" style={{ marginTop: 10 }}>
        {items.map(d => (
          <button key={d.id} className="card press row" onClick={() => onToggle(d.id)}>
            <div className="grow"><b>{d.name}</b><div className="sub">{d.provider}</div></div>
            {selected.includes(d.id) && <Check size={18} style={{ color: 'var(--ok)' }} />}
          </button>
        ))}
      </div>
    </Sheet>
  )
}
