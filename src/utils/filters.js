import { searchList } from './search.js'
export const DEF_FILTERS = { q: '', cat: '', provider: '', ad: false, malware: false, adult: false, doh: false, dot: false, doq: false, ipv6: false, dnssec: false, sort: 'az' }
export const FILTER_DEFS = [['ad', 'Ad blocking'], ['malware', 'Malware blocking'], ['adult', 'Adult filtering'], ['doh', 'DoH'], ['dot', 'DoT'], ['doq', 'DoQ'], ['ipv6', 'IPv6'], ['dnssec', 'DNSSEC']]
const T = {
  ad: d => d.features.ad, malware: d => d.features.malware, adult: d => d.features.adult,
  doh: d => d.endpoints.doh.length > 0, dot: d => d.endpoints.dot.length > 0, doq: d => d.endpoints.doq.length > 0,
  ipv6: d => d.endpoints.ipv6.length > 0, dnssec: d => d.features.dnssec
}
const S = {
  az: (a, b) => a.name.localeCompare(b.name),
  provider: (a, b) => a.provider.localeCompare(b.provider) || a.name.localeCompare(b.name),
  features: (a, b) => b.fcount - a.fcount || a.name.localeCompare(b.name)
}
export function applyFilters(list, f) {
  let out = f.q ? searchList(list, f.q) : list.slice()
  if (f.cat) out = out.filter(d => d.category.includes(f.cat))
  if (f.provider) out = out.filter(d => d.provider === f.provider)
  for (const k of Object.keys(T)) if (f[k]) out = out.filter(T[k])
  if (S[f.sort]) out.sort(S[f.sort])
  return out
}
export const activeCount = f => Object.keys(T).filter(k => f[k]).length + (f.provider ? 1 : 0)
