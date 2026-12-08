export const toast = (msg, kind = 'ok') =>
  window.dispatchEvent(new CustomEvent('dns-toast', { detail: { msg, kind, id: Math.random() } }))
export const openExplain = x => window.dispatchEvent(new CustomEvent('dns-explain', { detail: x }))
