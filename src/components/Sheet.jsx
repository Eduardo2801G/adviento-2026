import { useEffect, useState } from 'react'
import { MESSAGES } from '../data'

// Ventana que sube desde abajo al tocar un día
export default function Sheet({ day, unlocked, gift, onClose }) {
  const [shown, setShown] = useState(null)
  useEffect(() => { if (day) setShown(day) }, [day])
  const on = day !== null
  const d = shown

  let body = null
  if (d) {
    if (d > unlocked) {
      body = (
        <>
          <svg className="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <h4>Vuelve el {d} de diciembre</h4>
          <p>Esta sorpresa todavía no se puede abrir.</p>
        </>
      )
    } else {
      const [emoji, title, tag, text] = MESSAGES[d - 1]
      if (gift && (gift.phrase || gift.photo)) {
        body = (
          <>
            {gift.photo ? <img className="ph" src={gift.photo} alt="" /> : <div className="big">{emoji}</div>}
            {gift.phrase && <p className="gt">{gift.phrase}</p>}
          </>
        )
      } else {
        body = (
          <>
            <div className="big">{emoji}</div>
            <h4>{title}</h4>
            <div className="tag">{tag}</div>
            <p>{text}</p>
          </>
        )
      }
    }
  }

  return (
    <>
      <div id="shade" className={on ? 'on' : ''} onClick={onClose} />
      <div id="sheet" className={on ? 'on' : ''} role="dialog" aria-modal="true">
        <div className="inner">
          <button className="x" aria-label="Cerrar" onClick={onClose}>×</button>
          {d && <h3>{d} de diciembre</h3>}
          {body}
        </div>
      </div>
    </>
  )
}
