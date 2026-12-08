import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { loadDns } from '../data/load.js'
import { toast } from '../utils/toast.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
const DEF = { theme: 'dark', view: 'grid', motion: 'auto' }

export function AppProvider({ children }) {
  const [settings, setS] = useLocalStorage('settings', DEF)
  const [favorites, setFav] = useLocalStorage('favorites', [])
  const [recent, setRecent] = useLocalStorage('recent', [])
  const [searches, setSearches] = useLocalStorage('searches', [])
  const [compare, setCompare] = useLocalStorage('compare', [])
  const [checklist, setChecklist] = useLocalStorage('checklist', {})
  const [selectedId, setSelectedId] = useLocalStorage('selected', null)
  const [data, setData] = useState({ loading: true, error: '', list: [] })

  const load = useCallback(() => {
    setData(s => ({ ...s, loading: true, error: '' }))
    loadDns().then(list => setData({ loading: false, error: '', list }))
      .catch(e => setData({ loading: false, error: String((e && e.message) || e), list: [] }))
  }, [])
  useEffect(() => { load() }, [load])

  const st = { ...DEF, ...settings }
  useEffect(() => {
    const r = document.documentElement, mq = matchMedia('(prefers-color-scheme: light)')
    const ap = () => {
      const t = st.theme === 'system' ? (mq.matches ? 'light' : 'dark') : st.theme
      r.dataset.theme = t
      const m = document.querySelector('meta[name=theme-color]')
      if (m) m.setAttribute('content', t === 'light' ? '#f3f5fc' : '#0b1020')
    }
    ap(); r.dataset.motion = st.motion
    if (mq.addEventListener) mq.addEventListener('change', ap)
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', ap) }
  }, [st.theme, st.motion])

  const { list } = data
  const byId = useMemo(() => new Map(list.map(d => [d.id, d])), [list])
  const providers = useMemo(() => [...new Set(list.map(d => d.provider))].sort(), [list])
  const categories = useMemo(() => [...new Set(list.flatMap(d => d.category))].sort(), [list])
  const selected = byId.get(selectedId) || byId.get(favorites[0]) || list[0] || null

  const toggleFav = id => {
    const has = favorites.includes(id)
    setFav(has ? favorites.filter(x => x !== id) : [id, ...favorites])
    toast(has ? 'Removed from favorites' : 'Added to favorites')
  }
  const toggleCompare = id => {
    if (compare.includes(id)) setCompare(compare.filter(x => x !== id))
    else if (compare.length >= 3) toast('You can compare up to 3 servers', 'err')
    else { setCompare([...compare, id]); toast('Added to compare') }
  }
  const value = {
    ...data, reload: load, byId, providers, categories, selected, setSelectedId,
    settings: st, updateSettings: p => setS({ ...DEF, ...settings, ...p }),
    favorites, isFav: id => favorites.includes(id), toggleFav,
    recent, addRecent: id => setRecent(r => [id, ...r.filter(x => x !== id)].slice(0, 12)),
    searches, addSearch: q => { q = (q || '').trim(); if (q.length > 1) setSearches(s => [q, ...s.filter(x => x !== q)].slice(0, 8)) },
    clearSearches: () => setSearches([]),
    compare, toggleCompare, clearCompare: () => setCompare([]),
    checklist, setChecklistFor: (g, a) => setChecklist(c => ({ ...c, [g]: a })),
    resetAll: () => {
      try { Object.keys(localStorage).filter(k => k.startsWith('dnslib:')).forEach(k => localStorage.removeItem(k)) } catch (e) {}
      location.href = '/'
    }
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
