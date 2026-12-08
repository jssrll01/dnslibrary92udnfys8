export function detectDevice() {
  const u = navigator.userAgent || '', tp = navigator.maxTouchPoints || 0
  if (/android/i.test(u)) return 'android'
  if (/iphone|ipad|ipod/i.test(u) || (/Macintosh/.test(u) && tp > 1)) return 'ios'
  if (/windows/i.test(u)) return 'windows'
  if (/Mac/i.test(u)) return 'macos'
  if (/linux|x11|cros/i.test(u)) return 'linux'
  return 'other'
}
