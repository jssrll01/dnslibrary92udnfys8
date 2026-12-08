import { Search } from 'lucide-react'
export default function Empty({ icon: I = Search, title, text, children }) {
  return <div className="empty card"><I size={34} /><h3>{title}</h3>{text && <p className="sub">{text}</p>}{children}</div>
}
