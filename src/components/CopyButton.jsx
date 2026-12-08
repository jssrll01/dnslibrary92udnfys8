import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { copyText } from '../utils/clipboard.js'
function useOk() {
  const [ok, set] = useState(false)
  return [ok, () => { set(true); setTimeout(() => set(false), 1400) }]
}
export default function CopyButton({ text, label = 'Copied', size = 16 }) {
  const [ok, flash] = useOk()
  return (
    <button type="button" className={'icon-btn copy' + (ok ? ' ok' : '')} aria-label="Copy"
      onClick={async e => { e.preventDefault(); e.stopPropagation(); if (await copyText(text, label)) flash() }}>
      <Copy className="ic a" size={size} /><Check className="ic b" size={size} />
    </button>
  )
}
export function CopyPill({ text, label = 'Copied', children }) {
  const [ok, flash] = useOk()
  return (
    <button type="button" className={'btn ghost sm copy' + (ok ? ' ok' : '')}
      onClick={async () => { if (await copyText(text, label)) flash() }}>
      <span className="morph"><Copy className="ic a" size={15} /><Check className="ic b" size={15} /></span>{children}
    </button>
  )
}
