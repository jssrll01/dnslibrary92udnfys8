import { SlidersHorizontal } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import ViewToggle from './ViewToggle.jsx'
export default function FilterBar({ f, set, count, total, onOpen }) {
  const { categories } = useApp()
  return (
    <>
      <div className="chips">
        <button className={'chip' + (!f.cat ? ' on' : '')} onClick={() => set({ cat: '' })}>All</button>
        {categories.map(c => <button key={c} className={'chip' + (f.cat === c ? ' on' : '')} onClick={() => set({ cat: f.cat === c ? '' : c })}>{c}</button>)}
      </div>
      <div className="row between" style={{ margin: '6px 0 12px' }}>
        <button className="btn ghost sm" onClick={onOpen}><SlidersHorizontal size={15} />Filters{count ? ` · ${count}` : ''}</button>
        <div className="row"><span className="sub">{total} results</span><ViewToggle /></div>
      </div>
    </>
  )
}
