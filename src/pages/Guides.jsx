import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Tabs from '../components/Tabs.jsx'
import DnsPicker from '../components/DnsPicker.jsx'
import GuideList from '../components/GuideList.jsx'
import GuideView from '../components/GuideView.jsx'
import LearnTab from '../components/LearnTab.jsx'
import HelpTab from '../components/HelpTab.jsx'
const TABS = [{ id: 'setup', label: 'Setup' }, { id: 'learn', label: 'Learn' }, { id: 'help', label: 'Help' }]
export default function Guides() {
  const [sp, setSp] = useSearchParams(), tab = sp.get('tab') || 'setup', [gid, setGid] = useState('')
  const setTab = t => { setGid(''); setSp({ tab: t }, { replace: true }) }
  return (
    <>
      <PageHeader title="Guides" sub="Set up, learn and troubleshoot" />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'setup' && (gid ? <GuideView id={gid} onBack={() => setGid('')} /> : <div className="fadein"><DnsPicker /><GuideList onOpen={setGid} /></div>)}
      {tab === 'learn' && <LearnTab />}
      {tab === 'help' && <HelpTab />}
    </>
  )
}
