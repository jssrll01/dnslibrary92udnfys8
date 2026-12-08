import Reveal from './Reveal.jsx'
export default function Section({ title, right, children }) {
  return (
    <Reveal>
      <div className="sec"><h2>{title}</h2>{right}</div>
      {children}
    </Reveal>
  )
}
