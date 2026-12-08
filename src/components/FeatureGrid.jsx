import FeatureBadge from './FeatureBadge.jsx'
export default function FeatureGrid({ d }) {
  return (
    <div className="row wrap" style={{ gap: 6 }}>
      {['dnssec', 'ecs', 'ad', 'tracker', 'malware', 'phishing', 'adult', 'safe'].map(k => <FeatureBadge key={k} k={k} on={d.features[k]} />)}
      {['doh', 'dot', 'doq', 'ipv6'].map(k => <FeatureBadge key={k} k={k} on={d.endpoints[k].length > 0} />)}
    </div>
  )
}
