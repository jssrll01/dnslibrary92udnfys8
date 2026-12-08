import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import './hooks/useInstall.js'
import BottomNav from './components/BottomNav.jsx'
import ToastHost from './components/ToastHost.jsx'
import ExplainHost from './components/ExplainHost.jsx'
import { PageSkeleton } from './components/Skeleton.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Browse = lazy(() => import('./pages/Browse.jsx'))
const Search = lazy(() => import('./pages/Search.jsx'))
const Compare = lazy(() => import('./pages/Compare.jsx'))
const Favorites = lazy(() => import('./pages/Favorites.jsx'))
const Guides = lazy(() => import('./pages/Guides.jsx'))
const Tools = lazy(() => import('./pages/Tools.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))
const DnsDetail = lazy(() => import('./pages/DnsDetail.jsx'))
const Provider = lazy(() => import('./pages/Provider.jsx'))

export default function App() {
  const loc = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
  return (
    <>
      <Suspense fallback={<PageSkeleton />}>
        <main className="page" key={loc.pathname}>
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/search" element={<Search />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/dns/:id" element={<DnsDetail />} />
            <Route path="/provider/:name" element={<Provider />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Suspense>
      <BottomNav />
      <ToastHost />
      <ExplainHost />
    </>
  )
}
