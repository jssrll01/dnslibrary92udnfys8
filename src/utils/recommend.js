const has = (d, re) => d.category.some(c => re.test(c))
const enc = d => d.endpoints.doh.length || d.endpoints.dot.length || d.endpoints.doq.length
const W = {
  gaming: d => (has(d, /gam|speed|fast|perf/i) ? 25 : 0) + d.endpoints.ipv6.length * 3 + d.endpoints.ipv4.length * 2 + (d.endpoints.doq.length ? 4 : 0) + (d.features.ad || d.features.adult ? -6 : 6) + d.security * 0.2,
  privacy: d => d.privacy + (enc(d) ? 10 : 0) + (has(d, /priv/i) ? 15 : 0),
  family: d => (d.features.adult ? 35 : 0) + (d.features.safe ? 20 : 0) + (d.features.malware ? 15 : 0) + (d.features.phishing ? 10 : 0) + d.filter.level * 5,
  speed: d => (has(d, /speed|fast|perf|gam/i) ? 30 : 0) + d.endpoints.ipv4.length * 4 + d.endpoints.ipv6.length * 3 + (d.endpoints.doq.length ? 8 : 0) + (d.features.ad || d.features.adult ? -4 : 4) + d.security * 0.1,
  security: d => d.security + (d.features.malware ? 10 : 0) + (d.features.phishing ? 8 : 0) + (has(d, /secur/i) ? 12 : 0)
}
export function recommend(list, goal, n = 3) {
  const f = W[goal]; if (!f || !list.length) return []
  const s = list.map(d => ({ d, s: f(d) })).sort((a, b) => b.s - a.s).slice(0, n)
  const mx = Math.max(...s.map(x => x.s), 1)
  return s.map(x => ({ d: x.d, pct: Math.max(40, Math.min(99, Math.round(99 * Math.max(x.s, 0) / mx))) }))
}
export const featured = list => [...list].sort((a, b) => (b.privacy + b.security + b.fcount * 6) - (a.privacy + a.security + a.fcount * 6)).slice(0, 8)
