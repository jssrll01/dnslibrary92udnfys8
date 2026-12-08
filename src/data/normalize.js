import { privacyScore, securityScore, filterLevel } from '../utils/score.js'
const T = v => v === true || v === 'true' || v === 'yes' || v === 1
const S = v => (v == null ? '' : String(v).trim())
const A = v => (Array.isArray(v) ? v : v == null ? [] : [v]).map(S).filter(Boolean)
export function normalize(r, i) {
  r = r || {}
  const e = r.endpoints || {}, f = r.features || {}, p = r.privacy || {}, l = r.links || {}, m = r.metadata || {}
  const d = {
    id: S(r.id) || 'dns-' + i, name: S(r.name) || 'Unnamed DNS', provider: S(r.provider) || 'Unknown',
    description: S(r.description), category: A(r.category),
    endpoints: { ipv4: A(e.ipv4), ipv6: A(e.ipv6), dot: A(e.dns_over_tls), doh: A(e.dns_over_https), doq: A(e.dns_over_quic) },
    features: { dnssec: T(f.dnssec), ecs: T(f.ecs), ad: T(f.ad_blocking), tracker: T(f.tracker_blocking), malware: T(f.malware_blocking), phishing: T(f.phishing_blocking), adult: T(f.adult_content_filtering), safe: T(f.safe_search) },
    logging: S(p.logging_policy), policyUrl: S(p.privacy_policy_url), website: S(l.website), docs: S(l.documentation),
    status: S(m.status), verification: S(m.verification_status), verified: S(m.last_verified), notes: A(m.notes)
  }
  d.privacy = privacyScore(d); d.security = securityScore(d); d.filter = filterLevel(d)
  const x = d.features
  d.fcount = [x.dnssec, x.ad, x.tracker, x.malware, x.phishing, x.adult, x.safe].filter(Boolean).length + ['doh', 'dot', 'doq', 'ipv6'].filter(k => d.endpoints[k].length).length
  d.blob = [d.name, d.provider, d.description, ...d.category, ...Object.values(d.endpoints).flat()].join(' ').toLowerCase()
  return d
}
