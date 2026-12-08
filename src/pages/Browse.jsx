import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Wrench, Search, AlertTriangle } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import useCatalog from '../hooks/useCatalog.js'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import FilterSheet from '../components/FilterSheet.jsx'
import DnsList from '../components/DnsList.jsx'
import Empty from '../components/Empty.jsx'
import { CardSkeletons } from '../components/Skeleton.jsx'
export default function Browse() {
  const { loading, error, reload, settings } = useApp()
  const { f, items, set, reset, count } = useCatalog()
  const [open, setOpen] = useState(false)
  return (
    <>
      <PageHeader title="Browse" sub="Public DNS servers">
        <Link className="icon-btn" to="/favorites" aria-label="Favorites"><Heart size={18} /></Link>
        <Link className="icon-btn" to="/tools" aria-label="Tools"><Wrench size={18} /></Link>
      </PageHeader>
      <Link to="/search" className="field"><Search size={18} /><span>Search…</span></Link>
      <div style={{ height: 10 }} />
      {loading ? <CardSkeletons /> : error ? (
        <Empty icon={AlertTriangle} title="Could not load data" text={error}><button className="btn" onClick={reload}>Retry</button></Empty>
      ) : (
        <>
          <FilterBar f={f} set={set} count={count} total={items.length} onOpen={() => setOpen(true)} />
          <DnsList items={items} view={settings.view} reset={JSON.stringify(f)} />
        </>
      )}
      <FilterSheet open={open} onClose={() => setOpen(false)} f={f} set={set} reset={reset} />
    </>
  )
}
