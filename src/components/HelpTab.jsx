import { Link } from 'react-router-dom'
import { Gauge } from 'lucide-react'
import { TROUBLE } from '../data/guides.js'
import Accordion from './Accordion.jsx'
export default function HelpTab() {
  return (
    <div className="fadein">
      <div className="sec" style={{ marginTop: 0 }}><h2>Troubleshooting</h2></div>
      <Accordion items={TROUBLE} />
      <div className="card" style={{ marginTop: 6 }}>
        <b>Check that it works</b>
        <p className="sub" style={{ margin: '4px 0 10px' }}>Run a DoH lookup or compare response times from inside the app.</p>
        <Link to="/tools" className="btn sm"><Gauge size={15} />Open Tools</Link>
      </div>
    </div>
  )
}
