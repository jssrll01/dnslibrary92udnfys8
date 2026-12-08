import { Link } from 'react-router-dom'
import { Heart, Wrench, Shuffle, Sparkles } from 'lucide-react'
function Tile({ to, onClick, icon: I, label, sub, i, spin }) {
  const inner = <><span className="ti"><I size={20} className={spin ? 'rolling' : ''} /></span><span className="grow"><b>{label}</b><div className="sub">{sub}</div></span></>
  return to
    ? <Link to={to} className="card press tile" style={{ '--i': i }}>{inner}</Link>
    : <button className="card press tile" style={{ '--i': i }} onClick={onClick}>{inner}</button>
}
export default function QuickTiles({ favCount, onRandom, onQuiz, rolling }) {
  return (
    <div className="grid stagger" style={{ marginTop: 12 }}>
      <Tile to="/favorites" icon={Heart} label="Favorites" sub={favCount + ' saved'} i={0} />
      <Tile to="/tools" icon={Wrench} label="Tools" sub="Lookup & speed" i={1} />
      <Tile onClick={onRandom} icon={Shuffle} label="Random" sub="Surprise me" i={2} spin={rolling} />
      <Tile onClick={onQuiz} icon={Sparkles} label="Find mine" sub="Quick quiz" i={3} />
    </div>
  )
}
