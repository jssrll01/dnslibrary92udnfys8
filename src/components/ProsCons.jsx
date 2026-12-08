import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { prosCons } from '../utils/score.js'
export default function ProsCons({ d }) {
  const { pros, cons } = prosCons(d)
  const L = (arr, I, c) => arr.map(x => <div key={x} className="row" style={{ alignItems: 'flex-start', margin: '6px 0', fontSize: 13.5 }}><I size={15} style={{ color: c, flex: 'none', marginTop: 3 }} />{x}</div>)
  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
      <div className="card"><b>Pros</b>{pros.length ? L(pros, ThumbsUp, 'var(--ok)') : <p className="sub">None detected</p>}</div>
      <div className="card"><b>Cons</b>{cons.length ? L(cons, ThumbsDown, 'var(--err)') : <p className="sub">None detected</p>}</div>
    </div>
  )
}
