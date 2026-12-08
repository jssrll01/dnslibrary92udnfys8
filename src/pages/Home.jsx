import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TrendingUp, History, AlertTriangle } from 'lucide-react'
import { useApp } from '../store/AppContext.jsx'
import useInstall from '../hooks/useInstall.js'
import { featured } from '../utils/recommend.js'
import HomeHero from '../components/HomeHero.jsx'
import QuickTiles from '../components/QuickTiles.jsx'
import Carousel from '../components/Carousel.jsx'
import QuizSheet from '../components/QuizSheet.jsx'
import Empty from '../components/Empty.jsx'
import { Skel, CardSkeletons } from '../components/Skeleton.jsx'
export default function Home() {
  const { list, loading, error, reload, favorites, recent, byId } = useApp()
  const nav = useNavigate(), { can, install } = useInstall()
  const [quiz, setQuiz] = useState(false), [roll, setRoll] = useState(false)
  const feat = useMemo(() => featured(list), [list])
  if (loading) return <><Skel h={190} r={24} /><div style={{ height: 14 }} /><CardSkeletons n={4} /></>
  if (error) return <Empty icon={AlertTriangle} title="Could not load data" text={error}><button className="btn" onClick={reload}>Retry</button></Empty>
  const rec = recent.map(id => byId.get(id)).filter(Boolean).slice(0, 8)
  const pick = () => {
    if (!list.length) return
    setRoll(true)
    setTimeout(() => { setRoll(false); nav('/dns/' + encodeURIComponent(list[Math.floor(Math.random() * list.length)].id)) }, 520)
  }
  return (
    <>
      <HomeHero list={list} install={can ? install : null} />
      <QuickTiles favCount={favorites.length} onRandom={pick} onQuiz={() => setQuiz(true)} rolling={roll} />
      <div className="sec"><h2><TrendingUp size={16} />Featured</h2><Link to="/browse">See all</Link></div>
      <Carousel items={feat} />
      {rec.length > 0 && <><div className="sec"><h2><History size={16} />Recently viewed</h2></div><Carousel items={rec} mini /></>}
      <QuizSheet open={quiz} onClose={() => setQuiz(false)} />
    </>
  )
}
