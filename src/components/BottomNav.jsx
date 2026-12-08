import { Link, useLocation } from 'react-router-dom'
import { Home, Compass, GitCompare, BookOpen, Settings } from 'lucide-react'
const T = [['/', 'Home', Home], ['/browse', 'Browse', Compass], ['/compare', 'Compare', GitCompare], ['/guides', 'Guides', BookOpen], ['/settings', 'Settings', Settings]]
const idx = p => p === '/' ? 0 : /^\/(browse|search|favorites|dns|provider)/.test(p) ? 1 : p.startsWith('/compare') ? 2 : p.startsWith('/guides') ? 3 : p.startsWith('/settings') ? 4 : -1
export default function BottomNav() {
  const { pathname } = useLocation(), a = idx(pathname)
  return (
    <nav className="nav">
      <div className="nav-in">
        <span className="nav-ind" style={{ transform: `translateX(${Math.max(a, 0) * 100}%)`, opacity: a < 0 ? 0 : 1 }}><i /></span>
        {T.map(([to, l, I], i) => <Link key={to} to={to} className={i === a ? 'on' : ''}><I size={21} />{l}</Link>)}
      </div>
    </nav>
  )
}
