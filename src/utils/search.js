export const norm = s => String(s || '').toLowerCase()
export function searchList(list, q) {
  const t = norm(q).trim().split(/\s+/).filter(Boolean)
  if (!t.length) return list
  const out = []
  for (const d of list) {
    let sc = 0, ok = true
    const n = d.name.toLowerCase(), p = d.provider.toLowerCase()
    for (const w of t) {
      if (!d.blob.includes(w)) { ok = false; break }
      sc += n.startsWith(w) ? 3 : n.includes(w) ? 2 : p.includes(w) ? 1.5 : 1
    }
    if (ok) out.push([d, sc])
  }
  return out.sort((a, b) => b[1] - a[1]).map(x => x[0])
}
export function suggest(list, q, n = 6) {
  const s = norm(q).trim(); if (!s) return []
  const out = new Set()
  for (const d of list) {
    for (const v of [d.name, d.provider, ...d.category, ...d.endpoints.ipv4]) if (norm(v).includes(s)) out.add(v)
    if (out.size > 60) break
  }
  return [...out].sort((a, b) => {
    const x = norm(a).startsWith(s), y = norm(b).startsWith(s)
    return x === y ? a.length - b.length : x ? -1 : 1
  }).slice(0, n)
}
