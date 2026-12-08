import { useMemo } from 'react'
import useLocalStorage from './useLocalStorage.js'
import { useApp } from '../store/AppContext.jsx'
import { DEF_FILTERS, applyFilters, activeCount } from '../utils/filters.js'
export default function useCatalog() {
  const { list } = useApp()
  const [raw, setRaw] = useLocalStorage('filters', DEF_FILTERS)
  const f = { ...DEF_FILTERS, ...raw, q: '' }
  const items = useMemo(() => applyFilters(list, f), [list, raw])
  return { f, items, set: p => setRaw({ ...DEF_FILTERS, ...raw, ...p }), reset: () => setRaw(DEF_FILTERS), count: activeCount(f) }
}
