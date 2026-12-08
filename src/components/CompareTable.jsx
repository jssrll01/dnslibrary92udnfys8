import { Link } from 'react-router-dom'
import { Check, X } from 'lucide-react'
const T = v => (v ? <Check size={16} className="yes" /> : <X size={16} className="no" />)
const ROWS = [
  ['Provider', d => d.provider], ['Privacy', d => <b>{d.privacy}</b>], ['Security', d => <b>{d.security}</b>], ['Filtering', d => d.filter.label],
  ['DNSSEC', d => T(d.features.dnssec)], ['ECS', d => T(d.features.ecs)], ['Ads', d => T(d.features.ad)], ['Trackers', d => T(d.features.tracker)],
  ['Malware', d => T(d.features.malware)], ['Phishing', d => T(d.features.phishing)], ['Adult', d => T(d.features.adult)], ['SafeSearch', d => T(d.features.safe)],
  ['IPv4', d => d.endpoints.ipv4[0] || '—'], ['IPv6', d => T(d.endpoints.ipv6.length)], ['DoT', d => T(d.endpoints.dot.length)], ['DoH', d => T(d.endpoints.doh.length)], ['DoQ', d => T(d.endpoints.doq.length)],
  ['Logging', d => d.logging || '—'], ['Verified', d => d.verified || '—']
]
export default function CompareTable({ items, onRemove }) {
  const st = { '--n': items.length }
  return (
    <div className="cmp glass">
      <div className="cmp-r" style={st}>
        <span />
        {items.map(d => (
          <div key={d.id}>
            <Link to={'/dns/' + encodeURIComponent(d.id)}><b>{d.name}</b></Link><br />
            <button className="icon-btn" style={{ width: 24, height: 24, marginTop: 4 }} onClick={() => onRemove(d.id)} aria-label="Remove"><X size={12} /></button>
          </div>
        ))}
      </div>
      {ROWS.map(([l, f]) => <div className="cmp-r" style={st} key={l}><span>{l}</span>{items.map(d => <div key={d.id}>{f(d)}</div>)}</div>)}
    </div>
  )
}
