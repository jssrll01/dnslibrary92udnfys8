import { useState } from 'react'
import { Gamepad2, Lock, Baby, Zap, ShieldCheck, RotateCcw } from 'lucide-react'
import Sheet from './Sheet.jsx'
import RecommendList from './RecommendList.jsx'
const GOALS = [['gaming', 'Gaming', Gamepad2, 'Low latency, no heavy filtering'], ['privacy', 'Privacy', Lock, 'Minimal logging, encrypted'], ['family', 'Family', Baby, 'Block adult content & threats'], ['speed', 'Speed', Zap, 'Fastest everyday browsing'], ['security', 'Security', ShieldCheck, 'DNSSEC + malware blocking']]
export default function QuizSheet({ open, onClose }) {
  const [g, setG] = useState('')
  return (
    <Sheet open={open} onClose={onClose} title="Recommended for you">
      {!g ? (
        <>
          <p className="sub" style={{ marginBottom: 10 }}>What matters most to you?</p>
          <div className="list stagger">
            {GOALS.map(([k, l, I, s], i) => (
              <button key={k} className="card press tile" style={{ '--i': i }} onClick={() => setG(k)}>
                <span className="ti"><I size={20} /></span><span className="grow"><b>{l}</b><div className="sub">{s}</div></span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button className="btn ghost sm" style={{ marginBottom: 10 }} onClick={() => setG('')}><RotateCcw size={14} />Start over</button>
          <RecommendList goal={g} onPick={onClose} />
        </>
      )}
    </Sheet>
  )
}
