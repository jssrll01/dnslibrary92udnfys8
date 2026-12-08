import { useMemo, useState } from 'react'
import { Search as SearchIcon, X, History } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import useDebounce from '../hooks/useDebounce.js'
import { applyFilters, DEF_FILTERS, FILTER_DEFS } from '../utils/filters.js'
import { suggest } from '../utils/search.js'
import PageHeader from '../components/PageHeader.jsx'
import DnsList from '../components/DnsList.jsx'
import ViewToggle from '../components/ViewToggle.jsx'
import { CardSkeletons } from '../components/Skeleton.jsx'
export default function Search() {
  const { list, loading, searches, addSearch, clearSearches, settings } = useApp()
  const [q, setQ] = useState(''), [quick, setQuick] = useState({}), [sug, setSug] = useState(true)
  const dq = useDebounce(q, 120)
  const f = { ...DEF_FILTERS, ...quick, q: dq, sort: 'relevance' }
  const items = useMemo(() => applyFilters(list, f), [list, dq, quick])
  const sugs = useMemo(() => (sug && q.trim() ? suggest(list, q) : []), [list, q, sug])
  const pick = s => { setQ(s); setSug(false); addSearch(s) }
  return (
    <>
      <PageHeader back title="Search" />
      <label className="field">
        <SearchIcon size={18} />
        <input autoFocus value={q} placeholder="Name, provider, IP or keyword" inputMode="search" enterKeyHint="search"
          onChange={e => { setQ(e.target.value); setSug(true) }}
          onKeyDown={e => { if (e.key === 'Enter') { setSug(false); addSearch(q); e.target.blur() } }}
          onBlur={() => { if (items.length) addSearch(q) }} />
        {q && <button aria-label="Clear" onClick={() => { setQ(''); setSug(true) }}><X size={18} /></button>}
      </label>
      {sugs.length > 0 && (
        <div className="card fadein" style={{ padding: 4, marginTop: 8 }}>
          {sugs.map(s => <button key={s} className="sugg" onClick={() => pick(s)}><SearchIcon size={14} />{s}</button>)}
        </div>
      )}
      <div className="chips" style={{ marginTop: 10 }}>
        {FILTER_DEFS.map(([k, l]) => <button key={k} className={'chip' + (quick[k] ? ' on' : '')} onClick={() => setQuick({ ...quick, [k]: !quick[k] })}>{l}</button>)}
      </div>
      {!q.trim() && searches.length > 0 && (
        <>
          <div className="sec"><h2><History size={16} />Recent searches</h2><button className="link" onClick={clearSearches}>Clear</button></div>
          <div className="chips wrap">{searches.map(s => <button key={s} className="chip" onClick={() => pick(s)}>{s}</button>)}</div>
        </>
      )}
      <div className="row between" style={{ margin: '12px 0' }}><span className="sub">{items.length} results</span><ViewToggle /></div>
      {loading ? <CardSkeletons /> : <DnsList items={items} view={settings.view} reset={dq + JSON.stringify(quick)} />}
    </>
  )
}
