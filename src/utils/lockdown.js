// Client-side deterrents only (cannot truly prevent inspection)
export function lockdown() {
  const inField = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target && e.target.tagName) || (e.target && e.target.isContentEditable)
  const on = (t, f, o) => document.addEventListener(t, f, o)
  on('contextmenu', e => { if (!inField(e)) e.preventDefault() })
  on('dragstart', e => e.preventDefault())
  on('selectstart', e => { if (!inField(e)) e.preventDefault() })
  on('keydown', e => {
    const k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey
    if (k === 'f12' || (c && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (c && ['u', 's'].includes(k))) {
      e.preventDefault(); e.stopPropagation()
    }
  }, true)
  ;['gesturestart', 'gesturechange', 'gestureend'].forEach(t => on(t, e => e.preventDefault()))
  on('touchstart', e => { if (e.touches && e.touches.length > 1) e.preventDefault() }, { passive: false })
  on('touchmove', e => { if (e.touches && e.touches.length > 1) e.preventDefault() }, { passive: false })
  on('wheel', e => { if (e.ctrlKey) e.preventDefault() }, { passive: false })
}
