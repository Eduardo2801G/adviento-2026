import { useRef, useState } from 'react'
import { ENV, SANTA, DOODLES, WAVE } from '../art'

const CHARS = ['✦', '✧', '✨', '⋆', '✦']
const COLORS = ['#f4c34f', '#ffb6c8', '#fff3c4', '#f7d774']

// Polvo mágico que cae detrás del trineo
const makeSparkles = () =>
  Array.from({ length: 80 }, (_, n) => {
    const x = Math.random() * 100
    return {
      id: n, ch: CHARS[n % 5],
      style: {
        left: `${x}%`, top: `${32 + Math.random() * 10}%`,
        fontSize: 12 + Math.random() * 16, color: COLORS[n % 4],
        '--dx': `${(Math.random() - 0.5) * 70}px`, '--dy': `${160 + Math.random() * 320}px`,
        animationDuration: `${1.6 + Math.random() * 1.5}s`, animationDelay: `${0.3 + (x / 100) * 2.8}s`,
      },
    }
  })

export default function Intro({ onDone }) {
  const [cls, setCls] = useState('')
  const [sparkles, setSparkles] = useState([])
  const busy = useRef(false)

  function open() {
    if (busy.current) return
    busy.current = true
    setCls('go')
    setTimeout(() => { setCls('go fly'); setSparkles(makeSparkles()) }, 500)
    setTimeout(() => setCls('go fly out'), 3900)
    setTimeout(onDone, 4700)
  }

  return (
    <div id="intro" className={cls}>
      {DOODLES.map((d, i) => (
        <svg key={i} className="doodle" style={d.style} viewBox="0 0 60 60" dangerouslySetInnerHTML={{ __html: d.inner }} />
      ))}
      <div className="from">De parte de Tu persona favorita</div>
      <h1>Para mi Amor ✨🎄</h1>
      <svg className="wave" viewBox="0 0 130 20" dangerouslySetInnerHTML={{ __html: WAVE }} />
      <div className="sub">Para Mi amor</div>
      <svg id="env" viewBox="0 0 300 250" role="button" aria-label="Abrir el sobre" onClick={open} dangerouslySetInnerHTML={{ __html: ENV }} />
      <div className="hint">Toca el sobre para abrirlo 💌</div>
      <div id="santa" aria-hidden="true">
        <svg viewBox="0 0 440 130" dangerouslySetInnerHTML={{ __html: SANTA }} />
      </div>
      <div id="ho">¡Ho ho ho! 🎅🎄</div>
      {sparkles.map((s) => <span key={s.id} className="mg" style={s.style}>{s.ch}</span>)}
    </div>
  )
}
