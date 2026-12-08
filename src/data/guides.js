import { Smartphone, Monitor, Laptop, Terminal, Router, Globe } from 'lucide-react'
const host = v => String(v).replace(/^[a-z]+:\/\//i, '').replace(/[/:].*$/, '')
export const vals = d => ({ ipv4: d.endpoints.ipv4.slice(0, 2), ipv6: d.endpoints.ipv6.slice(0, 2), dotHost: d.endpoints.dot.slice(0, 1).map(host), doh: d.endpoints.doh.slice(0, 1), doq: d.endpoints.doq.slice(0, 1) })
export const USE = { ipv4: 'IPv4 DNS', ipv6: 'IPv6 DNS', dotHost: 'Private DNS hostname (DoT)', doh: 'DoH URL', doq: 'DoQ address' }
const linux = v => {
  const h = v.dotHost[0], ips = v.ipv4.length ? v.ipv4 : v.ipv6
  const dns = h ? ips.map(i => i + '#' + h).join(' ') : ips.join(' ')
  return `[Resolve]\nDNS=${dns}\nFallbackDNS=\nDNSOverTLS=${h ? 'yes' : 'no'}\nDNSSEC=allow-downgrade`
}
export const GUIDES = [
  { id: 'android', title: 'Android Private DNS', sub: 'Android 9+ · encrypted (DoT)', icon: Smartphone,
    steps: [
      { t: 'Open network settings', d: 'Settings → Network & internet (Samsung: Settings → Connections → More connection settings).' },
      { t: 'Open Private DNS', d: 'Tap Private DNS, then choose "Private DNS provider hostname".' },
      { t: 'Enter the hostname', d: 'Paste this hostname exactly (use the hostname, not an IP).', use: ['dotHost'] },
      { t: 'Save and test', d: 'Tap Save. If it says "Couldn\'t connect", check the hostname. Then open any website to confirm.' }
    ], revert: ['Settings → Network & internet → Private DNS.', 'Choose Automatic (or Off).'] },
  { id: 'ios', title: 'iPhone / iPad', sub: 'iOS & iPadOS · per Wi-Fi network', icon: Smartphone,
    steps: [
      { t: 'Open your Wi-Fi network', d: 'Settings → Wi-Fi → tap the (i) next to your connected network.' },
      { t: 'Configure DNS', d: 'Tap Configure DNS → Manual. Remove existing servers with the red minus button.' },
      { t: 'Add the servers', d: 'Tap Add Server and enter each address, then Save.', use: ['ipv4', 'ipv6'] },
      { t: 'Optional: encrypted DNS', d: 'iOS needs a DNS profile or provider app for DoH/DoT. Check the provider documentation for a profile, or use this URL in a compatible app.', use: ['doh'] }
    ], revert: ['Settings → Wi-Fi → (i) → Configure DNS.', 'Choose Automatic and Save.', 'Remove any DNS profile in Settings → General → VPN & Device Management.'] },
  { id: 'windows', title: 'Windows 10 / 11', sub: 'Wi-Fi or Ethernet · DoH on Windows 11', icon: Monitor,
    steps: [
      { t: 'Open adapter settings', d: 'Settings → Network & internet → Wi-Fi (or Ethernet) → Hardware properties.' },
      { t: 'Edit DNS assignment', d: 'Next to "DNS server assignment" click Edit → choose Manual → switch IPv4 on.' },
      { t: 'Enter IPv4 servers', d: 'Preferred and alternate DNS:', use: ['ipv4'] },
      { t: 'Optional IPv6', d: 'Switch IPv6 on and enter:', use: ['ipv6'] },
      { t: 'Windows 11: encrypted DNS', d: 'Set "Preferred DNS encryption" to Encrypted only (DNS over HTTPS) and paste the template if asked.', use: ['doh'] },
      { t: 'Save and flush cache', d: 'Click Save, then run this in Command Prompt:', cmd: 'ipconfig /flushdns' }
    ], revert: ['Edit DNS server assignment → Automatic (DHCP) → Save.', 'Run ipconfig /flushdns.'] },
  { id: 'macos', title: 'macOS', sub: 'System Settings · Wi-Fi / Ethernet', icon: Laptop,
    steps: [
      { t: 'Open Network', d: 'System Settings → Network → select Wi-Fi (or Ethernet) → Details…' },
      { t: 'Open DNS tab', d: 'Choose DNS in the sidebar. Remove existing servers with the minus button.' },
      { t: 'Add servers', d: 'Click + and add each address:', use: ['ipv4', 'ipv6'] },
      { t: 'Apply and flush', d: 'Click OK, then flush the cache in Terminal:', cmd: 'sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder' },
      { t: 'Optional: encrypted DNS', d: 'macOS needs a DNS profile or provider app for DoH/DoT.', use: ['doh'] }
    ], revert: ['System Settings → Network → Details → DNS.', 'Remove the added servers and click OK.', 'Flush the DNS cache again.'] },
  { id: 'linux', title: 'Linux (systemd-resolved)', sub: 'Ubuntu, Fedora, Arch…', icon: Terminal,
    steps: [
      { t: 'Open the config', d: 'Edit the resolved configuration file:', cmd: 'sudoedit /etc/systemd/resolved.conf' },
      { t: 'Add the settings', d: 'Replace the [Resolve] section with this block (auto-filled for your DNS):', cmd: linux },
      { t: 'Restart the service', d: 'Apply the change:', cmd: 'sudo systemctl restart systemd-resolved' },
      { t: 'Verify', d: 'Check that the servers are active:', cmd: 'resolvectl status' }
    ], revert: ['Remove your lines from /etc/systemd/resolved.conf (or set DNSOverTLS=no).', 'Run sudo systemctl restart systemd-resolved.'] },
  { id: 'router', title: 'Router (whole network)', sub: 'Covers every device on Wi-Fi', icon: Router,
    steps: [
      { t: 'Log in to your router', d: 'Open 192.168.0.1 or 192.168.1.1 in a browser. Credentials are often on the router label.' },
      { t: 'Find DNS settings', d: 'Look under Internet / WAN / DHCP / LAN settings for DNS servers.' },
      { t: 'Enter servers', d: 'Set primary and secondary DNS:', use: ['ipv4'] },
      { t: 'IPv6 (if supported)', d: 'Enter IPv6 DNS servers:', use: ['ipv6'] },
      { t: 'Save and reconnect', d: 'Save, reboot the router if needed, then reconnect your devices so they renew their DHCP lease.' }
    ], revert: ['Set DNS back to Automatic / ISP default.', 'Save and reboot the router.'] },
  { id: 'browser', title: 'Chrome / Edge / Firefox', sub: 'Encrypted DNS in the browser (DoH)', icon: Globe,
    steps: [
      { t: 'Chrome', d: 'Settings → Privacy and security → Security → Use secure DNS → With: Custom. Paste:', use: ['doh'] },
      { t: 'Edge', d: 'Settings → Privacy, search, and services → Security → Use secure DNS → Choose a service provider. Paste:', use: ['doh'] },
      { t: 'Firefox', d: 'Settings → Privacy & Security → DNS over HTTPS → Increased/Max Protection → Choose provider → Custom. Paste:', use: ['doh'] },
      { t: 'Verify', d: 'Open the Tools tab in this app and run a lookup to confirm the server responds.' }
    ], revert: ['Turn off "Use secure DNS" (Chrome/Edge).', 'Firefox: set DNS over HTTPS to Default Protection or Off.'] }
]
export const TROUBLE = [
  { q: 'No internet after changing DNS', a: 'Re-enter the addresses carefully, then revert to automatic DNS to confirm the DNS server is the cause. Toggle airplane mode or reconnect Wi-Fi afterwards.' },
  { q: 'Android: "Couldn\'t connect" in Private DNS', a: 'Use the DoT hostname, never an IP. Some networks block port 853: try another network or use a DoH-based browser setup instead.' },
  { q: 'Some websites or apps stopped loading', a: 'Filtering DNS may block them. Try an unfiltered DNS, or check if the domain is on a blocklist.' },
  { q: 'Public Wi-Fi login page does not appear', a: 'Captive portals need the network\'s own DNS. Temporarily set DNS to Automatic, sign in, then switch back.' },
  { q: 'DNS changes seem to be ignored', a: 'A VPN, router, or browser secure-DNS setting may override the system DNS. Flush the DNS cache and check those settings.' },
  { q: 'Browsing feels slower', a: 'The first lookup of each site is affected by latency. Use the Speed test in Tools to find a faster server.' },
  { q: 'How do I know which DNS I am using?', a: 'Run the lookup tool, or check your system network details (resolvectl status on Linux, ipconfig /all on Windows).' }
]
export const FAQ = [
  { q: 'What does DNS do?', a: 'It translates domain names into IP addresses so your device can connect to websites and apps.' },
  { q: 'Will a different DNS make my internet faster?', a: 'It can speed up the first lookup of each site, but not your download speed. The gain is usually small.' },
  { q: 'Is public DNS safe?', a: 'Reputable providers are safe, but they can see your queries. Choose one with a clear privacy policy and encrypted DNS.' },
  { q: 'DoH, DoT or DoQ: which should I use?', a: 'Use what your device supports: DoT for Android, DoH for browsers and Windows 11, DoQ where available for the lowest latency.' },
  { q: 'Does DNS hide my browsing from my ISP?', a: 'Encrypted DNS hides your lookups, but your ISP can still see the IP addresses you connect to. Use a VPN for full privacy.' },
  { q: 'Can DNS block ads and malware?', a: 'Yes, filtering resolvers refuse known bad or ad domains. They are not as thorough as a browser ad blocker.' },
  { q: 'How do I undo changes?', a: 'Every guide includes a revert section that returns you to your default (automatic) DNS.' },
  { q: 'Is this data live?', a: 'The list is cached for offline use and refreshed when you are online. Always verify on the provider\'s website.' }
]
export const PROTOCOLS = [
  { n: 'Plain DNS', port: 'UDP/TCP 53', enc: 'None', priv: 'Anyone on the network can read and alter queries', best: 'Legacy devices & routers' },
  { n: 'DNS over TLS (DoT)', port: 'TCP 853', enc: 'TLS', priv: 'Encrypted, but easy to spot and block by port', best: 'Android Private DNS, Linux' },
  { n: 'DNS over HTTPS (DoH)', port: 'TCP 443', enc: 'HTTPS', priv: 'Encrypted and blends with web traffic', best: 'Browsers, Windows 11' },
  { n: 'DNS over QUIC (DoQ)', port: 'UDP 853', enc: 'QUIC/TLS 1.3', priv: 'Encrypted with faster setup, newer support', best: 'Low-latency apps' }
]
export const WHICH = [['gaming', 'Gaming & streaming', 'Choose low latency with little filtering.'], ['privacy', 'Privacy', 'Choose no-logging policies, no ECS and encrypted DNS.'], ['family', 'Family & kids', 'Choose adult filtering, safe search and malware blocking.'], ['speed', 'Everyday speed', 'Choose large anycast providers with IPv4 + IPv6.'], ['security', 'Security', 'Choose DNSSEC, malware and phishing protection.']]
