import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../store/AppContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import DnsList from '../components/DnsList.jsx'
import ExportBar from '../components/ExportBar.jsx'
import Empty from '../components/Empty.jsx'
export default function Favorites() {
  const { favorites, byId, settings } = useApp()
  const items = favorites.map(id => byId.get(id)).filter(Boolean)
  return (
    <>
      <PageHeader back title="Favorites" sub={items.length + ' saved'} />
      {items.length === 0 ? (
        <Empty icon={Heart} title="No favorites yet" text="Tap the heart on any DNS server to save it."><Link className="btn" to="/browse">Browse servers</Link></Empty>
      ) : (
        <>
          <div style={{ marginBottom: 12 }}><ExportBar items={items} name="dns-favorites" /></div>
          <DnsList items={items} view={settings.view} reset={String(items.length)} />
        </>
      )}
    </>
  )
}
