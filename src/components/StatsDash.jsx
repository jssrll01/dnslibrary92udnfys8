import { useApp } from '../store/AppContext.jsx'
import Counter from './Counter.jsx'
const Bar = ({ label, n, max }) => <div className="bar-r"><span>{label}</span><div className="bar"><i style={{ '--s': n / Math.max(max, 1) }} /></div><span>{n}</span></div>
export default function StatsDash() {
  const { list, categories, providers } = useApp()
  const cnt = fn => list.filter(fn).length
  const feats = [['DNSSEC', d => d.features.dnssec], ['Ad blocking', d => d.features.ad], ['Trackers', d => d.features.tracker], ['Malware', d => d.features.malware], ['Phishing', d => d.features.phishing], ['Adult filter', d => d.features.adult], ['Safe search', d => d.features.safe], ['IPv6', d => d.endpoints.ipv6.length], ['DoH', d => d.endpoints.doh.length], ['DoT', d => d.endpoints.dot.length], ['DoQ', d => d.endpoints.doq.length]]
  const ver = cnt(d => /verified/i.test(d.verification) && !/\b(un|not)/i.test(d.verification))
  return (
    <div className="fadein">
      <div className="grid">
        {[['Servers', list.length], ['Providers', providers.length], ['Categories', categories.length], ['Verified', ver]].map(([l, n]) => <div className="card stat" key={l}><b><Counter value={n} /></b><span>{l}</span></div>)}
      </div>
      <div className="sec"><h2>By category</h2></div>
      <div className="card">{categories.map(c => <Bar key={c} label={c} n={cnt(d => d.category.includes(c))} max={list.length} />)}{!categories.length && <p className="sub">No categories.</p>}</div>
      <div className="sec"><h2>Feature coverage</h2></div>
      <div className="card">{feats.map(([l, f]) => <Bar key={l} label={l} n={cnt(f)} max={list.length} />)}</div>
    </div>
  )
}
