import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import HeartButton from '../components/HeartButton.jsx'
import DetailHero from '../components/DetailHero.jsx'
import ScoreBlock from '../components/ScoreBlock.jsx'
import FeatureGrid from '../components/FeatureGrid.jsx'
import ProsCons from '../components/ProsCons.jsx'
import EndpointsBlock from '../components/EndpointsBlock.jsx'
import MetaBlock from '../components/MetaBlock.jsx'
import Section from '../components/Section.jsx'
import Empty from '../components/Empty.jsx'
import { Skel } from '../components/Skeleton.jsx'
export default function DnsDetail() {
  const { id } = useParams(), { byId, loading, addRecent } = useApp()
  const d = byId.get(id)
  useEffect(() => { if (d) addRecent(d.id) }, [d && d.id])
  if (loading) return <><PageHeader back title="Loading…" /><Skel h={140} r={18} /></>
  if (!d) return <><PageHeader back title="Not found" /><Empty icon={SearchX} title="DNS server not found" text="It may have been removed from the library." /></>
  return (
    <>
      <PageHeader back title={d.name} sub={<Link className="link" to={'/provider/' + encodeURIComponent(d.provider)}>{d.provider}</Link>}><HeartButton id={d.id} /></PageHeader>
      <DetailHero d={d} />
      <Section title="Scores"><ScoreBlock d={d} /></Section>
      <Section title="Features"><FeatureGrid d={d} /></Section>
      <Section title="Pros & cons"><ProsCons d={d} /></Section>
      <Section title="Addresses & endpoints"><EndpointsBlock d={d} /></Section>
      <Section title="Details"><MetaBlock d={d} /></Section>
    </>
  )
}
