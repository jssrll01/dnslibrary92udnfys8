const L = [
  [/adult|porn|nsfw/i, 'Resolvers that block adult content, often with safe search enforced.'],
  [/famil|kid|child|parent/i, 'Family-safe resolvers: adult content blocking, safe search and malware protection for children.'],
  [/\bad|ads|track/i, 'Resolvers focused on blocking advertising and tracking domains.'],
  [/malware|secur|threat/i, 'Security-first resolvers: DNSSEC validation and blocking of malware, phishing and botnets.'],
  [/privacy/i, 'Privacy-first resolvers that minimise logging, avoid ECS and use encrypted protocols.'],
  [/gam/i, 'Low-latency resolvers with little or no filtering, good for gaming and streaming.'],
  [/speed|fast|perf/i, 'Resolvers tuned for speed with large anycast networks and fast caches.'],
  [/unfilter|uncensor/i, 'Resolvers that answer everything without filtering or blocking.'],
  [/general|public|default/i, 'General-purpose public resolvers: reliable everyday DNS with little or no filtering.']
]
export const catInfo = c => (L.find(([re]) => re.test(c)) || [0, `Servers tagged "${c}" in the library.`])[1]
