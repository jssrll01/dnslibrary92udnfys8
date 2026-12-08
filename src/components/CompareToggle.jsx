import { GitCompare } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
export default function CompareToggle({ id }) {
  const { compare, toggleCompare } = useApp(), on = compare.includes(id)
  return (
    <button type="button" aria-label="Compare" className={'icon-btn cmpbtn' + (on ? ' on' : '')}
      onClick={e => { e.preventDefault(); e.stopPropagation(); toggleCompare(id) }}>
      <GitCompare size={15} />
    </button>
  )
}
