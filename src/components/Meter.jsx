import Counter from './Counter.jsx'
export const scoreColor = v => (v >= 70 ? 'var(--ok)' : v >= 40 ? 'var(--warn)' : 'var(--err)')
export default function Meter({ label, value = 0 }) {
  return (
    <div className="meter">
      <div className="m-top"><span>{label}</span><b><Counter value={value} />/100</b></div>
      <div className="m-bar"><i style={{ '--s': value / 100, '--c': scoreColor(value) }} /></div>
    </div>
  )
}
