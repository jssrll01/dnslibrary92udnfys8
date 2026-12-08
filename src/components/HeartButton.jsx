import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
export default function HeartButton({ id }) {
  const { isFav, toggleFav } = useApp(), [b, setB] = useState(false), fav = isFav(id)
  return (
    <button type="button" aria-label="Favorite" className={'icon-btn heart' + (fav ? ' on' : '')}
      onClick={e => { e.preventDefault(); e.stopPropagation(); toggleFav(id); if (!fav) { setB(true); setTimeout(() => setB(false), 480) } }}>
      <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
      {b && <i className="burst">{[0, 1, 2, 3, 4, 5].map(i => <b key={i} style={{ '--a': i * 60 + 'deg' }} />)}</i>}
    </button>
  )
}
