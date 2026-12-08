import { toast } from './toast.js'
export async function copyText(t, label = 'Copied') {
  let ok = false
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); ok = true } } catch (e) {}
  if (!ok) {
    try {
      const a = document.createElement('textarea')
      a.value = t; a.setAttribute('readonly', '')
      a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;-webkit-user-select:text;user-select:text'
      document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length)
      ok = document.execCommand('copy'); a.remove()
    } catch (e) {}
  }
  toast(ok ? label : 'Copy failed', ok ? 'ok' : 'err')
  return ok
}
