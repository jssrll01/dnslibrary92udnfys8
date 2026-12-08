export const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, Math.round(v)))
const enc = d => d.endpoints.doh.length || d.endpoints.dot.length || d.endpoints.doq.length
export function privacyScore(d) {
  const L = d.logging.toLowerCase(); let s = 40
  if (/no[ -]?log|not (log|store|retain|keep)|zero|never log|without log|does not (log|store|retain)/.test(L)) s += 35
  else if (/anonym|minimal|limited|aggregate|24 ?h|short|hours|deleted/.test(L)) s += 18
  else if (L) s -= 8
  if (enc(d)) s += 10
  if (!d.features.ecs) s += 10
  if (d.policyUrl) s += 5
  return clamp(s)
}
export function securityScore(d) {
  let s = 0
  if (d.features.dnssec) s += 30
  s += 8 * ['doh', 'dot', 'doq'].filter(k => d.endpoints[k].length).length
  if (d.features.malware) s += 20
  if (d.features.phishing) s += 15
  if (d.endpoints.ipv6.length) s += 5
  if (/verified/i.test(d.verification) && !/\b(un|not)/i.test(d.verification)) s += 6
  return clamp(s)
}
export function filterLevel(d) {
  const f = d.features, n = [f.ad, f.tracker, f.malware, f.phishing, f.adult, f.safe].filter(Boolean).length
  const level = n === 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : 3
  return { n, level, label: ['None', 'Light', 'Moderate', 'Strict'][level] }
}
export function prosCons(d) {
  const pros = [], cons = [], f = d.features, e = d.endpoints
  const P = ['doh', 'dot', 'doq'].filter(k => e[k].length).map(k => k.toUpperCase())
  if (f.dnssec) pros.push('Validates DNSSEC signatures')
  if (P.length) pros.push('Encrypted DNS: ' + P.join(', '))
  if (e.ipv6.length) pros.push('IPv6 supported')
  if (f.malware || f.phishing) pros.push('Blocks malware / phishing')
  if (f.ad || f.tracker) pros.push('Blocks ads / trackers')
  if (f.adult || f.safe) pros.push('Family-friendly filtering')
  if (!f.ecs) pros.push('No ECS: better privacy')
  if (d.privacy >= 70) pros.push('Strong privacy posture')
  if (!f.dnssec) cons.push('No DNSSEC validation')
  if (!P.length) cons.push('No encrypted DNS endpoints')
  if (f.ecs) cons.push('Sends EDNS Client Subnet (less private)')
  if (!e.ipv6.length) cons.push('No IPv6 endpoints')
  if (d.filter.level === 0) cons.push('No content filtering')
  if (!d.policyUrl) cons.push('No privacy policy link')
  if (d.logging && d.privacy < 60) cons.push('Logging policy may retain data')
  return { pros, cons }
}
