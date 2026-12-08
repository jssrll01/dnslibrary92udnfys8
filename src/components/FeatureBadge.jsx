import { Check, X, Info } from 'lucide-react'
import { FEATURES } from '../data/features.js'
import { openExplain } from '../utils/toast.js'
export default function FeatureBadge({ k, on = true }) {
  const tone = !on ? '' : k === 'ecs' ? 'warn' : 'ok'
  return (
    <button type="button" className={'badge ' + tone} style={{ opacity: on ? 1 : 0.6 }} onClick={() => openExplain(k)}>
      {on ? <Check size={12} /> : <X size={12} />}{(FEATURES[k] || {}).label || k}<Info size={11} />
    </button>
  )
}
