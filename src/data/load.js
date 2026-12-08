import { normalize } from './normalize.js'
export async function loadDns() {
  const r = await fetch(import.meta.env.BASE_URL + 'dns-servers.json')
  if (!r.ok) throw new Error('Could not load dns-servers.json (' + r.status + ')')
  const j = await r.json()
  const a = Array.isArray(j) ? j : (j.servers || j.data || j.dns || [])
  const seen = new Set()
  return a.map((x, i) => { const d = normalize(x, i); if (seen.has(d.id)) d.id = d.id + '-' + i; seen.add(d.id); return d })
}
