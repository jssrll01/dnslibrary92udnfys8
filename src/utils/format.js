export const dnsObj = d => ({ name: d.name, provider: d.provider, ipv4: d.endpoints.ipv4, ipv6: d.endpoints.ipv6, dns_over_tls: d.endpoints.dot, dns_over_https: d.endpoints.doh, dns_over_quic: d.endpoints.doq })
export const dnsJson = d => JSON.stringify(Array.isArray(d) ? d.map(dnsObj) : dnsObj(d), null, 2)
export const dnsText = d => {
  const L = [`${d.name} (${d.provider})`]
  for (const [k, v] of [['IPv4', d.endpoints.ipv4], ['IPv6', d.endpoints.ipv6], ['DoT', d.endpoints.dot], ['DoH', d.endpoints.doh], ['DoQ', d.endpoints.doq]])
    if (v.length) L.push(`${k}: ${v.join(', ')}`)
  return L.join('\n')
}
export const allText = d => [...d.endpoints.ipv4, ...d.endpoints.ipv6, ...d.endpoints.dot, ...d.endpoints.doh, ...d.endpoints.doq].join('\n')
export const textMany = a => a.map(dnsText).join('\n\n')
export function download(name, text, type = 'application/json') {
  const u = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a'); a.href = u; a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 1500)
}
