import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../store/AppContext.jsx'
import { recommend } from '../utils/recommend.js'
import Badge from './Badge.jsx'
export default function RecommendList({ goal, onPick }) {
  const { list } = useApp()
  const r = useMemo(() => recommend(list, goal), [list, goal])
  return (
    <div className="list">
      {r.map(({ d, pct }) => (
        <Link key={d.id} to={'/dns/' + encodeURIComponent(d.id)} onClick={onPick} className="card press row">
          <div className="grow"><b>{d.name}</b><div className="sub">{d.provider}</div></div>
          <Badge tone="ok">{pct}% match</Badge>
        </Link>
      ))}
    </div>
  )
}
