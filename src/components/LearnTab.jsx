import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { GLOSSARY } from '../data/features.js'
import { catInfo } from '../data/categories.js'
import { FAQ, PROTOCOLS, WHICH } from '../data/guides.js'
import { useApp } from '../store/AppContext.jsx'
import Accordion from './Accordion.jsx'
import RecommendList from './RecommendList.jsx'
const Glossary = () => {
  const [q, setQ] = useState('')
  const items = useMemo(() => GLOSSARY.filter(g => (g.term + g.def).toLowerCase().includes(q.toLowerCase())), [q])
  return (
    <>
      <label className="field" style={{ marginBottom: 10 }}><Search size={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search terms" /></label>
      <div className="list">{items.map(g => <div className="card" key={g.term}><b>{g.term}</b><p className="sub" style={{ marginTop: 4 }}>{g.def}</p></div>)}</div>
    </>
  )
}
const Protocols = () => (
  <div className="list stagger">
    {PROTOCOLS.map((p, i) => (
      <div className="card" style={{ '--i': i }} key={p.n}>
        <b>{p.n}</b>
        <div className="kv"><span>Port</span><span>{p.port}</span></div>
        <div className="kv"><span>Encryption</span><span>{p.enc}</span></div>
        <div className="kv"><span>Privacy</span><span>{p.priv}</span></div>
        <div className="kv"><span>Best for</span><span>{p.best}</span></div>
      </div>
    ))}
  </div>
)
const Categories = () => {
  const { categories, list } = useApp()
  return (
    <div className="list">
      {categories.map(c => <div className="card" key={c}><div className="row between"><b>{c}</b><span className="sub">{list.filter(d => d.category.includes(c)).length} servers</span></div><p className="sub" style={{ marginTop: 4 }}>{catInfo(c)}</p></div>)}
      {!categories.length && <p className="sub">No categories in the data.</p>}
    </div>
  )
}
const Which = () => (
  <Accordion items={WHICH.map(([k, t, b]) => ({ q: t, a: <><p>{b}</p><div style={{ marginTop: 10 }}><RecommendList goal={k} /></div></> }))} />
)
const Faq = () => <Accordion items={FAQ} />
const SECS = [['glossary', 'Glossary', Glossary], ['protocols', 'Protocols', Protocols], ['categories', 'Categories', Categories], ['which', 'Which DNS?', Which], ['faq', 'FAQ', Faq]]
export default function LearnTab() {
  const [s, setS] = useState('glossary'), C = SECS.find(x => x[0] === s)[2]
  return (
    <>
      <div className="chips">{SECS.map(([k, l]) => <button key={k} className={'chip' + (s === k ? ' on' : '')} onClick={() => setS(k)}>{l}</button>)}</div>
      <div key={s} className="fadein" style={{ marginTop: 8 }}><C /></div>
    </>
  )
}
