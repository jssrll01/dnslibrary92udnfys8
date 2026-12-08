import { ExternalLink } from 'lucide-react'
const Ext = ({ href, children }) => <a className="btn ghost sm" href={href} target="_blank" rel="noreferrer noopener"><ExternalLink size={14} />{children}</a>
export default function MetaBlock({ d }) {
  return (
    <div className="card">
      <div className="kv"><span>Logging policy</span><span>{d.logging || 'Not stated'}</span></div>
      <div className="kv"><span>Last verified</span><span>{d.verified || '—'}</span></div>
      <div className="kv"><span>Status</span><span>{d.status || '—'}</span></div>
      {d.notes.length > 0 && <ul style={{ margin: '10px 0 0 18px', fontSize: 13.5, color: 'var(--mut)' }}>{d.notes.map(n => <li key={n}>{n}</li>)}</ul>}
      <div className="row wrap" style={{ marginTop: 12 }}>
        {d.website && <Ext href={d.website}>Website</Ext>}
        {d.docs && <Ext href={d.docs}>Docs</Ext>}
        {d.policyUrl && <Ext href={d.policyUrl}>Privacy policy</Ext>}
      </div>
    </div>
  )
}
