import { Link } from 'react-router-dom'
import Badge from './Badge.jsx'
export default function Carousel({ items, mini }) {
  return (
    <div className="car">
      {items.map(d => (
        <Link key={d.id} to={'/dns/' + encodeURIComponent(d.id)} className={mini ? 'card press' : 'feat press'}>
          <b style={{ fontSize: 16 }}>{d.name}</b>
          <span className="sub">{d.provider}</span>
          {!mini && <span className="sub">Privacy {d.privacy} · Security {d.security}</span>}
          <div className="row wrap" style={{ gap: 4, marginTop: 'auto' }}>
            {d.features.dnssec && <Badge tone="info">DNSSEC</Badge>}
            {d.endpoints.doh.length > 0 && <Badge tone="info">DoH</Badge>}
            {d.filter.level > 0 && <Badge tone="info">{d.filter.label}</Badge>}
          </div>
        </Link>
      ))}
    </div>
  )
}
