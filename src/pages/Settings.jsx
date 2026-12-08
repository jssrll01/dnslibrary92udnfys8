import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Share2, RotateCcw, Info, BookOpen } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import useInstall from '../hooks/useInstall.js'
import PageHeader from '../components/PageHeader.jsx'
import ExportBar from '../components/ExportBar.jsx'
import Sheet from '../components/Sheet.jsx'
import { copyText } from '../utils/clipboard.js'
const Seg = ({ value, opts, onChange }) => (
  <div className="seg">{opts.map(([k, l]) => <button key={k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>)}</div>
)
export default function Settings() {
  const { settings, updateSettings, favorites, byId, list, resetAll } = useApp()
  const { can, done, install } = useInstall()
  const [about, setAbout] = useState(false), [reset, setReset] = useState(false)
  const favs = favorites.map(id => byId.get(id)).filter(Boolean)
  const share = async () => {
    try { if (navigator.share) { await navigator.share({ title: 'DNS Library', url: location.origin }); return } } catch (e) { return }
    copyText(location.origin, 'Link copied')
  }
  return (
    <>
      <PageHeader title="Settings" />
      <div className="card">
        <div className="sub">Theme</div>
        <div style={{ margin: '6px 0 12px' }}><Seg value={settings.theme} onChange={theme => updateSettings({ theme })} opts={[['dark', 'Dark'], ['light', 'Light'], ['system', 'System']]} /></div>
        <div className="sub">Default view</div>
        <div style={{ margin: '6px 0 12px' }}><Seg value={settings.view} onChange={view => updateSettings({ view })} opts={[['grid', 'Grid'], ['list', 'List']]} /></div>
        <div className="sub">Animations</div>
        <div style={{ marginTop: 6 }}><Seg value={settings.motion} onChange={motion => updateSettings({ motion })} opts={[['auto', 'Auto'], ['reduce', 'Reduced'], ['full', 'Full']]} /></div>
      </div>
      <div className="sec"><h2>App</h2></div>
      <div className="card">
        <div className="srow"><span>Install app</span>{done ? <span className="badge ok">Installed</span> : <button className="btn sm" onClick={install}><Download size={15} />{can ? 'Install' : 'How to'}</button>}</div>
        <div className="srow"><span>Share DNS Library</span><button className="btn ghost sm" onClick={share}><Share2 size={15} />Share</button></div>
        <div className="srow"><span>Glossary & FAQ</span><Link className="btn ghost sm" to="/guides?tab=learn"><BookOpen size={15} />Open</Link></div>
        <div className="srow" style={{ borderBottom: 0 }}><span>About</span><button className="btn ghost sm" onClick={() => setAbout(true)}><Info size={15} />About</button></div>
      </div>
      <div className="sec"><h2>Your data</h2></div>
      <div className="card">
        <p className="sub" style={{ marginBottom: 10 }}>Export your {favs.length} favorite{favs.length === 1 ? '' : 's'} as JSON, text or a file.</p>
        {favs.length ? <ExportBar items={favs} name="dns-favorites" /> : <p className="sub">No favorites yet.</p>}
        <div className="srow" style={{ borderBottom: 0, marginTop: 8 }}>
          <span>Reset all data</span>
          <button className="btn ghost sm" style={{ color: 'var(--err)' }} onClick={() => setReset(true)}><RotateCcw size={15} />Reset</button>
        </div>
      </div>
      <Sheet open={about} onClose={() => setAbout(false)} title="About DNS Library">
        <div className="kv"><span>Version</span><span>1.0.0</span></div>
        <div className="kv"><span>Servers in library</span><span>{list.length}</span></div>
        <p className="sub" style={{ marginTop: 12 }}>Browse, search, understand and set up public DNS servers. Data is cached for offline use. Always confirm details on the provider's website before relying on them.</p>
      </Sheet>
      <Sheet open={reset} onClose={() => setReset(false)} title="Reset all data?">
        <p className="mut">This clears favorites, recent items, searches, compare list, checklist progress and settings on this device.</p>
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn ghost grow" onClick={() => setReset(false)}>Cancel</button>
          <button className="btn grow" onClick={resetAll}>Reset</button>
        </div>
      </Sheet>
    </>
  )
}
