import CopyButton, { CopyPill } from './CopyButton.jsx'
import { allText, dnsJson, dnsText } from '../utils/format.js'
const SEC = [['IPv4', 'ipv4'], ['IPv6', 'ipv6'], ['DNS over TLS (DoT)', 'dot'], ['DNS over HTTPS (DoH)', 'doh'], ['DNS over QUIC (DoQ)', 'doq']]
export default function EndpointsBlock({ d }) {
  return (
    <>
      <div className="row wrap" style={{ marginBottom: 10 }}>
        <CopyPill text={allText(d)} label="All values copied">Copy all</CopyPill>
        <CopyPill text={dnsJson(d)} label="JSON copied">As JSON</CopyPill>
        <CopyPill text={dnsText(d)} label="Text copied">As text</CopyPill>
      </div>
      {SEC.map(([t, k]) => {
        const v = d.endpoints[k]
        return (
          <div key={k} className="card" style={{ marginBottom: 10 }}>
            <div className="row between" style={{ marginBottom: 8 }}><b>{t}</b>{v.length > 1 && <CopyButton text={v.join('\n')} label={t + ' copied'} />}</div>
            {v.length ? v.map(x => <div className="ep" key={x}><span className="mono">{x}</span><CopyButton text={x} /></div>) : <p className="sub">Not provided</p>}
          </div>
        )
      })}
    </>
  )
}
