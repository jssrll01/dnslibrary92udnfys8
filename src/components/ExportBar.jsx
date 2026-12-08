import { Download } from 'lucide-react'
import { CopyPill } from './CopyButton.jsx'
import { dnsJson, textMany, download } from '../utils/format.js'
import { toast } from '../utils/toast.js'
export default function ExportBar({ items, name = 'dns-selection' }) {
  if (!items.length) return null
  return (
    <div className="row wrap">
      <CopyPill text={dnsJson(items)} label="JSON copied">JSON</CopyPill>
      <CopyPill text={textMany(items)} label="Text copied">Text</CopyPill>
      <button className="btn ghost sm" onClick={() => { download(name + '.json', dnsJson(items)); toast('Downloaded') }}><Download size={15} />File</button>
    </div>
  )
}
