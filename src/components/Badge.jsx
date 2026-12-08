export default function Badge({ tone = '', children, className = '' }) {
  return <span className={`badge ${tone} ${className}`}>{children}</span>
}
const tone = s => /\b(un|not)/i.test(s) || /pending|unknown|review|partial/i.test(s) ? 'warn'
  : /deprecat|offline|down|inactive|dead|broken|retired/i.test(s) ? 'err'
  : /verified|active|online|ok|healthy|working/i.test(s) ? 'ok' : 'info'
export function StatusBadge({ d }) {
  return <>{d.status && <Badge tone={tone(d.status)}>{d.status}</Badge>}{d.verification && <Badge tone={tone(d.verification)}>{d.verification}</Badge>}</>
}
