export const FEATURES = {
  dnssec: { label: 'DNSSEC', long: 'DNSSEC adds cryptographic signatures to DNS records. A validating resolver checks them, so forged or tampered answers (cache poisoning) are rejected. It proves authenticity, not privacy.', tip: 'Look for DNSSEC if security matters more than anything else.' },
  ecs: { label: 'ECS (EDNS Client Subnet)', long: 'ECS lets a resolver pass part of your IP address (usually your subnet) to authoritative servers so CDNs can reply with a closer server. It can improve speed but reduces privacy.', tip: 'Privacy-focused resolvers usually keep ECS off.' },
  ad: { label: 'Ad blocking', long: 'The resolver refuses to resolve known advertising domains, so many ads never load on every app and device using it.', tip: 'DNS ad blocking cannot remove ads served from the same domain as content.' },
  tracker: { label: 'Tracker blocking', long: 'Blocks domains used for analytics and cross-site tracking, reducing profiling and saving a little data.' },
  malware: { label: 'Malware blocking', long: 'Blocks domains known to host malware, botnet control servers and exploit kits, stopping many infections at the DNS step.' },
  phishing: { label: 'Phishing blocking', long: 'Blocks domains impersonating banks, shops and services to steal passwords or payment details.' },
  adult: { label: 'Adult content filtering', long: 'Blocks adult websites at DNS level, handy for family or school networks.', tip: 'Combine with Safe Search for the best coverage.' },
  safe: { label: 'Safe search', long: 'Forces search engines (Google, Bing, YouTube, DuckDuckGo) into their safe mode by rewriting their DNS answers.' },
  doh: { label: 'DNS over HTTPS (DoH)', long: 'DNS queries travel inside normal HTTPS (port 443). Nobody on the local network can read or tamper with them, and they blend with web traffic. Supported by Chrome, Edge, Firefox and Windows 11.', tip: 'DoH is best for browsers and networks that block port 853.' },
  dot: { label: 'DNS over TLS (DoT)', long: 'DNS queries are wrapped in a TLS tunnel on port 853. Simple and fast, and it is what Android Private DNS uses.', tip: 'Use the hostname (not the IP) in Android Private DNS.' },
  doq: { label: 'DNS over QUIC (DoQ)', long: 'DNS over the QUIC transport (UDP port 853). Encrypted like DoT, with faster connection setup and better behaviour on weak networks. Newer, with growing support.' },
  ipv4: { label: 'IPv4', long: 'Classic IP addresses like 1.1.1.1. Every DNS server offers these and every device understands them.' },
  ipv6: { label: 'IPv6', long: 'Next-generation IP addresses. IPv6 DNS lets devices on IPv6 networks reach the resolver directly.' }
}
const EXTRA = [
  { term: 'DNS', def: 'The Domain Name System turns names like example.com into IP addresses that computers use to connect.' },
  { term: 'Resolver', def: 'The DNS server your device asks. It looks up answers (or returns them from cache) and replies to you.' },
  { term: 'Anycast', def: 'One IP address announced from many locations. Your queries reach the nearest server, which lowers latency.' },
  { term: 'Latency', def: 'How long a lookup takes, in milliseconds. Lower is faster, but it only affects the first load of a site.' },
  { term: 'TTL', def: 'Time To Live: how long an answer may be cached before it must be looked up again.' },
  { term: 'Logging policy', def: 'What a provider says it records about your queries and for how long. Read the privacy policy to confirm.' },
  { term: 'Private DNS', def: 'Android setting that enables DNS over TLS system-wide using a hostname you provide.' },
  { term: 'Cache poisoning', def: 'An attack where fake answers are injected into a resolver so users get sent to wrong sites. DNSSEC defends against it.' },
  { term: 'NXDOMAIN', def: 'The answer meaning that a domain name does not exist.' }
]
export const GLOSSARY = [...Object.values(FEATURES).map(f => ({ term: f.label, def: f.long })), ...EXTRA].sort((a, b) => a.term.localeCompare(b.term))
