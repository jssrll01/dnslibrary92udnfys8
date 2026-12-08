import { useEffect, useState } from 'react'
import { toast } from '../utils/toast.js'
let deferred = null
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferred = e
  window.dispatchEvent(new Event('dns-installable'))
})
export default function useInstall() {
  const [can, setCan] = useState(!!deferred)
  const [done, setDone] = useState(() => matchMedia('(display-mode: standalone)').matches)
  useEffect(() => {
    const a = () => setCan(true), b = () => { setDone(true); setCan(false) }
    window.addEventListener('dns-installable', a); window.addEventListener('appinstalled', b)
    return () => { window.removeEventListener('dns-installable', a); window.removeEventListener('appinstalled', b) }
  }, [])
  const install = async () => {
    if (!deferred) { toast('Use browser menu: Add to Home screen'); return }
    deferred.prompt()
    try { await deferred.userChoice } catch (e) {}
    deferred = null; setCan(false)
  }
  return { can, done, install }
}
