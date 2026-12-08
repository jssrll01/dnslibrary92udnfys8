const TYPES = { A: 1, AAAA: 28 }
export const dohBase = d => {
  const v = (d.endpoints.doh[0] || '').replace(/\{\?dns\}/, '')
  return /^https?:\/\//i.test(v) ? v : 'https://' + v + '/dns-query'
}
export function buildQuery(name, type = 'A') {
  const b = [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0]
  for (const p of name.replace(/\.$/, '').split('.')) {
    const x = new TextEncoder().encode(p); b.push(x.length, ...x)
  }
  b.push(0, 0, TYPES[type] || 1, 0, 1)
  return new Uint8Array(b)
}
const skip = (u, o) => { for (;;) { const l = u[o]; if (l === 0) return o + 1; if ((l & 0xc0) === 0xc0) return o + 2; o += l + 1 } }
export function parseAnswer(buf) {
  const u = new Uint8Array(buf), dv = new DataView(buf)
  const rcode = u[3] & 15, qd = dv.getUint16(4), an = dv.getUint16(6)
  let o = 12; const answers = []
  for (let i = 0; i < qd; i++) o = skip(u, o) + 4
  for (let i = 0; i < an; i++) {
    o = skip(u, o)
    const t = dv.getUint16(o), ttl = dv.getUint32(o + 4), rl = dv.getUint16(o + 8); o += 10
    let value = ''
    if (t === 1 && rl === 4) value = [...u.slice(o, o + 4)].join('.')
    else if (t === 28 && rl === 16) { const g = []; for (let k = 0; k < 16; k += 2) g.push(dv.getUint16(o + k).toString(16)); value = g.join(':') }
    else value = t === 5 ? '(alias)' : 'type ' + t
    answers.push({ type: t === 1 ? 'A' : t === 28 ? 'AAAA' : t === 5 ? 'CNAME' : 'T' + t, value, ttl })
    o += rl
  }
  return { rcode, answers }
}
export const RCODES = ['OK (NOERROR)', 'Format error', 'Server failure', 'Domain not found (NXDOMAIN)', 'Not implemented', 'Refused']
export async function dohQuery(base, name = 'example.com', type = 'A', timeout = 6000) {
  const q = buildQuery(name, type)
  const b64 = btoa(String.fromCharCode(...q)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  const url = base + (base.includes('?') ? '&' : '?') + 'dns=' + b64
  const ctl = new AbortController(), id = setTimeout(() => ctl.abort(), timeout), t0 = performance.now()
  try {
    const r = await fetch(url, { headers: { accept: 'application/dns-message' }, signal: ctl.signal, cache: 'no-store' })
    if (!r.ok) throw new Error('HTTP ' + r.status)
    const buf = await r.arrayBuffer()
    return { ms: performance.now() - t0, ...parseAnswer(buf) }
  } finally { clearTimeout(id) }
}
