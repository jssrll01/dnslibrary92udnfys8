import { ArrowLeft, Check } from 'lucide-react'
import { GUIDES, USE, vals } from '../data/guides.js'
import { useApp } from '../store/AppContext.jsx'
import CopyButton from './CopyButton.jsx'
import DnsPicker from './DnsPicker.jsx'
import Accordion from './Accordion.jsx'
export default function GuideView({ id, onBack }) {
  const g = GUIDES.find(x => x.id === id), { selected, checklist, setChecklistFor } = useApp()
  const v = selected ? vals(selected) : null, done = checklist[id] || []
  const toggle = i => setChecklistFor(id, done.includes(i) ? done.filter(x => x !== i) : [...done, i])
  return (
    <div className="fadein">
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="icon-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="grow"><b style={{ fontSize: 18 }}>{g.title}</b><div className="sub">{done.length} of {g.steps.length} steps done</div></div>
      </div>
      <div className="prog" style={{ marginBottom: 14 }}><i style={{ '--s': done.length / g.steps.length }} /></div>
      <DnsPicker />
      <div className="card" style={{ marginBottom: 12 }}>
        {g.steps.map((s, i) => {
          const cmd = typeof s.cmd === 'function' ? (v ? s.cmd(v) : '') : s.cmd
          return (
            <div className="step" key={i}>
              <button className={'chk' + (done.includes(i) ? ' on' : '')} onClick={() => toggle(i)} aria-label="Mark done"><Check size={15} /></button>
              <div className="grow">
                <b>{i + 1}. {s.t}</b>
                <p className="sub" style={{ margin: '2px 0 8px' }}>{s.d}</p>
                {v && (s.use || []).map(k => (
                  <div key={k}>
                    <div className="sub">{USE[k]}</div>
                    {v[k].length ? v[k].map(x => <div className="ep" key={x}><span className="mono">{x}</span><CopyButton text={x} /></div>)
                      : <p className="sub" style={{ margin: '4px 0 8px' }}>Not provided by {selected.name}</p>}
                  </div>
                ))}
                {cmd && <div className="ep"><span className="mono" style={{ whiteSpace: 'pre-wrap' }}>{cmd}</span><CopyButton text={cmd} /></div>}
              </div>
            </div>
          )
        })}
      </div>
      <Accordion items={[{ q: 'Revert to default DNS', a: <ol>{g.revert.map(r => <li key={r}>{r}</li>)}</ol> }]} />
    </div>
  )
}
