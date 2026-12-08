import { SearchX } from 'lucide-react'
import DnsCard from './DnsCard.jsx'
import Empty from './Empty.jsx'
import useChunk from '../hooks/useChunk.js'
export default function DnsList({ items, view, reset = '' }) {
  const [n, ref] = useChunk(items.length, 20, reset)
  if (!items.length) return <Empty icon={SearchX} title="No DNS servers found" text="Try removing a filter or changing your search." />
  return (
    <>
      <div className={(view === 'list' ? 'list' : 'grid') + ' stagger'}>
        {items.slice(0, n).map((d, i) => <DnsCard key={d.id} d={d} i={i} />)}
      </div>
      {n < items.length && <div ref={ref} style={{ height: 40 }} />}
      <p className="sub" style={{ textAlign: 'center', margin: '12px 0' }}>Showing {n} of {items.length}</p>
    </>
  )
}
