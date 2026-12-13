import { useState } from 'react'
import { remote, getToken, setToken, checkToken, saveGift } from '../lib/gifts'
import { compressImage } from '../lib/image'

function Login({ onOk, onClose }) {
  const [token, setTk] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function go() {
    setBusy(true); setErr('')
    const ok = await checkToken(token.trim())
    setBusy(false)
    if (ok) { setToken(token.trim()); onOk() }
    else setErr('Ese token no funciona o no tiene permiso en este repositorio.')
  }
  return (
    <>
      <h2>Panel de regalos 🎁</h2>
      <p>Pega aquí tu token de GitHub (solo hace falta la primera vez en este teléfono).</p>
      <input className="inp" type="password" placeholder="github_pat_..." value={token} onChange={(e) => setTk(e.target.value)} />
      {err && <p style={{ color: '#a22' }}>{err}</p>}
      <div className="row">
        <button className="btn sec" onClick={onClose}>Cerrar</button>
        <button className="btn" onClick={go} disabled={busy || !token.trim()}>{busy ? 'Comprobando…' : 'Entrar'}</button>
      </div>
    </>
  )
}

function Editor({ day, gift, onBack, onSaved }) {
  const [phrase, setPhrase] = useState(gift?.phrase || '')
  const [photo, setPhoto] = useState(gift?.photo || '')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(gift?.photo || '')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function pick(e) {
    const f = e.target.files[0]
    if (!f) return
    try {
      const blob = await compressImage(f)
      setFile(blob)
      setPreview(URL.createObjectURL(blob))
    } catch (er) { setMsg(er.message) }
  }
  function removePhoto() { setPhoto(''); setFile(null); setPreview('') }

  async function save() {
    setBusy(true); setMsg('Guardando…')
    try {
      await saveGift(day, { phrase: phrase.trim(), photo, file })
      await onSaved()
      onBack()
    } catch (er) {
      setMsg(er.message || 'No se pudo guardar')
      setBusy(false)
    }
  }

  return (
    <>
      <h2>Día {day} de diciembre</h2>
      <p>Pon una foto, una frase, o las dos.</p>
      {preview && <img className="pvi" src={preview} alt="" />}
      <div className="row" style={{ marginTop: 0 }}>
        <label className="btn sec" style={{ textAlign: 'center' }}>
          📷 Elegir foto
          <input type="file" accept="image/*" hidden onChange={pick} />
        </label>
        <button className="btn sec" onClick={removePhoto}>Quitar foto</button>
      </div>
      <textarea className="inp" placeholder="Escribe la frase de hoy..." value={phrase} onChange={(e) => setPhrase(e.target.value)} />
      {msg && <p>{msg}</p>}
      <div className="row">
        <button className="btn sec" onClick={onBack} disabled={busy}>Volver</button>
        <button className="btn" onClick={save} disabled={busy}>Guardar</button>
      </div>
    </>
  )
}

export default function Admin({ gifts, onSaved, onClose }) {
  const [authed, setAuthed] = useState(!remote || Boolean(getToken()))
  const [day, setDay] = useState(null)

  let content
  if (!authed) content = <Login onOk={() => setAuthed(true)} onClose={onClose} />
  else if (day) content = <Editor key={day} day={day} gift={gifts[day]} onBack={() => setDay(null)} onSaved={onSaved} />
  else content = (
    <>
      <h2>Panel de regalos 🎁</h2>
      <p>Toca un día para poner su regalo: foto, frase o las dos.</p>
      {!remote && <p style={{ color: '#7a1f2b' }}>Modo local: los cambios solo se ven en este dispositivo. Al subirlo a GitHub, ella los verá en el suyo.</p>}
      {Array.from({ length: 24 }, (_, i) => i + 1).map((d) => {
        const g = gifts[d], has = g && (g.phrase || g.photo)
        return (
          <div className="ar" key={d} onClick={() => setDay(d)}>
            <div className="n">{d}</div>
            {g?.photo && <img src={g.photo} alt="" />}
            <div className="t">{has ? g.phrase || 'Solo foto' : '(mensaje por defecto)'}</div>
            <span>{has ? '✓' : '›'}</span>
          </div>
        )
      })}
      <div className="abar">
        <button className="btn sec" onClick={onClose}>Cerrar</button>
        {remote && <button className="btn sec" onClick={() => { setToken(''); setAuthed(false) }}>Salir</button>}
      </div>
    </>
  )

  return <div id="adm" className="on">{content}</div>
}
