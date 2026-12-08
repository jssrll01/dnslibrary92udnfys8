import { useState } from 'react'
import { Plus, Trash2, GitCompare } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import CompareTable from '../components/CompareTable.jsx'
import PickerSheet from '../components/PickerSheet.jsx'
import ExportBar from '../components/ExportBar.jsx'
import Empty from '../components/Empty.jsx'
export default function Compare() {
  const { list, byId, compare, toggleCompare, clearCompare } = useApp()
  const [open, setOpen] = useState(false)
  const items = compare.map(id => byId.get(id)).filter(Boolean)
  return (
    <>
      <PageHeader title="Compare" sub="Up to 3 servers side by side">
        {items.length > 0 && <button className="icon-btn" aria-label="Clear" onClick={clearCompare}><Trash2 size={17} /></button>}
      </PageHeader>
      <div className="row wrap" style={{ marginBottom: 12 }}>
        {items.length < 3 && <button className="btn sm" onClick={() => setOpen(true)}><Plus size={15} />Add DNS</button>}
        <ExportBar items={items} name="dns-compare" />
      </div>
      {items.length === 0 ? (
        <Empty icon={GitCompare} title="Nothing to compare yet" text="Add servers here, or tap the compare icon on any card."><button className="btn" onClick={() => setOpen(true)}>Choose servers</button></Empty>
      ) : (
        <>
          {items.length === 1 && <p className="sub" style={{ marginBottom: 10 }}>Add at least one more server to compare.</p>}
          <CompareTable items={items} onRemove={toggleCompare} />
        </>
      )}
      <PickerSheet open={open} onClose={() => setOpen(false)} list={list} selected={compare} onToggle={toggleCompare} title="Add to compare" />
    </>
  )
}
