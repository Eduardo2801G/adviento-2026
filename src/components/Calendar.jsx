import { useEffect, useRef, useState } from 'react'
import { untilChristmas } from '../lib/dates'
import { WAVE } from '../art'

const LOCK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
)
const HEART = (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z" /></svg>
)

function Countdown() {
  const [t, setT] = useState(untilChristmas)
  useEffect(() => {
    const id = setInterval(() => setT(untilChristmas()), 60000)
    return () => clearInterval(id)
  }, [])
  if (!t) return <div className="count"><b>¡Feliz Navidad!</b></div>
  return (
    <>
      <div className="count">
        {t.m > 0 && <><b>{t.m}</b><small>{t.m === 1 ? 'mes' : 'meses'}</small></>}
        <b>{t.d}</b><small>{t.d === 1 ? 'día' : 'días'}</small>
        <b>{t.h}</b><small>horas</small>
      </div>
      <div className="lbl">para Navidad</div>
    </>
  )
}

export default function Calendar({ opened, unlocked, onDay, onSecret }) {
  const taps = useRef({ n: 0, t: 0 })

  // 5 toques seguidos en el corazón del final abren el panel de regalos
  function secret() {
    const k = taps.current
    clearTimeout(k.t)
    k.n++
    k.t = setTimeout(() => (k.n = 0), 1500)
    if (k.n >= 5) { k.n = 0; onSecret() }
  }

  return (
    <main id="app">
      <header>
        <h1>Para mi Amor ✨🎄</h1>
        <svg className="wave" viewBox="0 0 130 20" dangerouslySetInnerHTML={{ __html: WAVE }} />
        <p>Un regalo de Tu persona favorita para Mi amor</p>
        <Countdown />
        <div className="bar"><div style={{ width: `${Math.max(3, Math.round((opened.length / 24) * 100))}%` }} /></div>
      </header>
      <h2>Diciembre De 2026</h2>
      <div className="grid">
        {Array.from({ length: 24 }, (_, i) => i + 1).map((d) => {
          const locked = d > unlocked, done = opened.includes(d)
          return (
            <button
              key={d}
              className={`card c${(d - 1) % 3}${locked ? ' locked' : ''}${done ? ' done' : ''}`}
              aria-label={locked ? `Día ${d}, bloqueado` : `Abrir día ${d}`}
              onClick={() => onDay(d)}
            >
              <span className="arc">⌒</span>
              <span className="num">{d}</span>
              {locked ? LOCK : done ? HEART : null}
              {!locked && !done && <span className="dot" />}
            </button>
          )
        })}
      </div>
      <div className="foot">hecho con mucho cariño <span id="sec" onClick={secret}>♡</span></div>
    </main>
  )
}
