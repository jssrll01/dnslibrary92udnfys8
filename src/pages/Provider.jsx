import { useParams } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import DnsList from '../components/DnsList.jsx'
import FeatureBadge from '../components/FeatureBadge.jsx'
import Empty from '../components/Empty.jsx'
export default function Provider() {
  const { name } = useParams(), { list, settings } = useApp()
  const items = list.filter(d => d.provider === name)
  if (!items.length) return <><PageHeader back title={name} /><Empty icon={Building2} title="Provider not found" /></>
  const avg = k => Math.round(items.reduce((s, d) => s + d[k], 0) / items.length)
  const web = (items.find(d => d.website) || {}).website
  const feats = ['dnssec', 'ad', 'tracker', 'malware', 'phishing', 'adult', 'safe'].filter(k => items.some(d => d.features[k]))
  const prots = ['doh', 'dot', 'doq', 'ipv6'].filter(k => items.some(d => d.endpoints[k].length))
  return (
    <>
      <PageHeader back title={name} sub={items.length + ' DNS server' + (items.length > 1 ? 's' : '')} />
      <div className="card">
        <div className="kv"><span>Avg privacy score</span><span>{avg('privacy')}/100</span></div>
        <div className="kv"><span>Avg security score</span><span>{avg('security')}/100</span></div>
        {web && <div className="kv"><span>Website</span><a className="link" href={web} target="_blank" rel="noreferrer noopener">{web.replace(/^https?:\/\//, '')}</a></div>}
        <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
          {feats.map(k => <FeatureBadge key={k} k={k} />)}{prots.map(k => <FeatureBadge key={k} k={k} />)}
        </div>
      </div>
      <div className="sec"><h2>Servers</h2></div>
      <DnsList items={items} view={settings.view} reset={name} />
    </>
  )
}
