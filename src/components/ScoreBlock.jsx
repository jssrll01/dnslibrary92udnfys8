import { Info } from 'lucide-react'
import Meter from './Meter.jsx'
import { openExplain } from '../utils/toast.js'
export default function ScoreBlock({ d }) {
  return (
    <div className="card" style={{ display: 'grid', gap: 14 }}>
      <Meter label="Privacy score" value={d.privacy} />
      <Meter label="Security score" value={d.security} />
      <div className="meter">
        <div className="m-top">
          <button className="row" style={{ gap: 4 }} onClick={() => openExplain({ title: 'Filtering level', body: 'Counts how many blocklists are active: ads, trackers, malware, phishing, adult content and safe search. None = unfiltered, Light = 1-2, Moderate = 3-4, Strict = 5+.' })}>Filtering level <Info size={12} /></button>
          <b>{d.filter.label}</b>
        </div>
        <div className="lvl">{[1, 2, 3].map(n => <i key={n} className={d.filter.level >= n ? 'on' : ''} />)}</div>
      </div>
    </div>
  )
}
