import { LayoutGrid, List } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
export default function ViewToggle() {
  const { settings, updateSettings } = useApp()
  return (
    <div className="row" style={{ gap: 6 }}>
      <button className={'icon-btn' + (settings.view === 'grid' ? ' on' : '')} style={settings.view === 'grid' ? { color: 'var(--acc)' } : null} aria-label="Grid view" onClick={() => updateSettings({ view: 'grid' })}><LayoutGrid size={17} /></button>
      <button className="icon-btn" style={settings.view === 'list' ? { color: 'var(--acc)' } : null} aria-label="List view" onClick={() => updateSettings({ view: 'list' })}><List size={17} /></button>
    </div>
  )
}
