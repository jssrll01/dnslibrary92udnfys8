import { Link } from 'react-router-dom'
import { Search, Download } from 'lucide-react'
import Counter from './Counter.jsx'
export default function HomeHero({ list, install }) {
  const prov = new Set(list.map(d => d.provider)).size
  const enc = list.filter(d => d.endpoints.doh.length || d.endpoints.dot.length || d.endpoints.doq.length).length
  return (
    <div className="hero">
      <div className="row">
        <img src={import.meta.env.BASE_URL + 'icon.svg'} width="46" height="46" alt="" draggable="false" />
        <div className="grow"><h1>DNS Library</h1><div className="sub">Find, understand and set up public DNS</div></div>
      </div>
      <Link to="/search" className="field" style={{ marginTop: 14 }}><Search size={18} /><span>Search name, provider or IP…</span></Link>
      <div className="hero-stats">
        <div><b><Counter value={list.length} /></b><span>Servers</span></div>
        <div><b><Counter value={prov} /></b><span>Providers</span></div>
        <div><b><Counter value={enc} /></b><span>Encrypted</span></div>
      </div>
      {install && <button className="btn block" style={{ marginTop: 12 }} onClick={install}><Download size={16} />Install app</button>}
    </div>
  )
}
