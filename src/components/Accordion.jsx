import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
export default function Accordion({ items }) {
  const [o, setO] = useState(-1)
  return (
    <div>
      {items.map((x, i) => (
        <div key={i} className={'acc' + (o === i ? ' open' : '')}>
          <button onClick={() => setO(o === i ? -1 : i)}><span>{x.q}</span><ChevronDown size={18} /></button>
          <div className="acc-b"><div><div className="acc-in">{x.a}</div></div></div>
        </div>
      ))}
    </div>
  )
}
