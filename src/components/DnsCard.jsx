import { memo } from 'react'
import { Link } from 'react-router-dom'
import HeartButton from './HeartButton.jsx'
import CompareToggle from './CompareToggle.jsx'
import Badge from './Badge.jsx'
function tags(d) {
  const t = [], e = d.endpoints, f = d.features
  if (f.dnssec) t.push('DNSSEC')
  if (e.doh.length) t.push('DoH')
  if (e.dot.length) t.push('DoT')
  if (e.doq.length) t.push('DoQ')
  if (f.ad) t.push('Ads')
  if (f.malware) t.push('Malware')
  if (f.adult) t.push('Adult')
  if (e.ipv6.length) t.push('IPv6')
  return t
}
export default memo(function DnsCard({ d, i = 0 }) {
  const t = tags(d)
  return (
    <Link to={'/dns/' + encodeURIComponent(d.id)} className="card dc press" style={{ '--i': Math.min(i, 8) }}>
      <HeartButton id={d.id} />
      <div><div className="dc-name">{d.name}</div><div className="dc-prov">{d.provider}</div></div>
      {d.description && <div className="dc-desc">{d.description}</div>}
      <div className="dc-badges">
        {t.slice(0, 4).map(x => <Badge key={x} tone="info">{x}</Badge>)}
        {t.length > 4 && <Badge>+{t.length - 4}</Badge>}
      </div>
      <div className="dc-foot"><span>{d.filter.label} filter · P{d.privacy}/S{d.security}</span><CompareToggle id={d.id} /></div>
    </Link>
  )
})
