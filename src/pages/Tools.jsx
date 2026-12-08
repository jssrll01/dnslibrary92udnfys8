import { useSearchParams } from 'react-router-dom'
import { useApp } from '../store/AppContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Tabs from '../components/Tabs.jsx'
import LookupTool from '../components/LookupTool.jsx'
import SpeedTest from '../components/SpeedTest.jsx'
import StatsDash from '../components/StatsDash.jsx'
import { Skel } from '../components/Skeleton.jsx'
const TABS = [{ id: 'lookup', label: 'Lookup' }, { id: 'speed', label: 'Speed' }, { id: 'stats', label: 'Stats' }]
export default function Tools() {
  const { loading } = useApp()
  const [sp, setSp] = useSearchParams(), tab = sp.get('tab') || 'lookup', dns = sp.get('dns') || ''
  return (
    <>
      <PageHeader back title="Tools" sub="Test, measure and explore" />
      <Tabs tabs={TABS} value={tab} onChange={t => setSp(dns ? { tab: t, dns } : { tab: t }, { replace: true })} />
      {loading ? <Skel h={160} r={18} /> : (
        <>
          {tab === 'lookup' && <LookupTool initial={dns} />}
          {tab === 'speed' && <SpeedTest />}
          {tab === 'stats' && <StatsDash />}
        </>
      )}
    </>
  )
}
