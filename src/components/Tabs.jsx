export default function Tabs({ tabs, value, onChange }) {
  const i = Math.max(0, tabs.findIndex(t => t.id === value))
  return (
    <div className="tabs">
      {tabs.map(t => <button key={t.id} className={t.id === value ? 'on' : ''} onClick={() => onChange(t.id)}>{t.label}</button>)}
      <i style={{ width: 100 / tabs.length + '%', transform: `translateX(${i * 100}%)` }} />
    </div>
  )
}
