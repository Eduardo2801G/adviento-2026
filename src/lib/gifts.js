import { blobToDataURL } from './image'

// Los regalos viven en el propio repositorio de GitHub:
//   gifts.json  -> las frases y qué foto lleva cada día
//   fotos/      -> las fotos
// Sin VITE_GH_REPO funciona en "modo local" (solo en este navegador).
const REPO = import.meta.env.VITE_GH_REPO // "usuario/repositorio"
const BRANCH = import.meta.env.VITE_GH_BRANCH || 'main'

export const remote = Boolean(REPO)
const API = `https://api.github.com/repos/${REPO}/contents`
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`

const TK = 'adviento-gh-token'
export const getToken = () => { try { return localStorage.getItem(TK) || '' } catch { return '' } }
export const setToken = (t) => { try { t ? localStorage.setItem(TK, t) : localStorage.removeItem(TK) } catch { /* nada */ } }

const headers = (raw) => ({
  Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
})
const decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), (c) => c.charCodeAt(0)))
const encode = (s) => { const b = new TextEncoder().encode(s); let x = ''; b.forEach((c) => (x += String.fromCharCode(c))); return btoa(x) }

/** Comprueba que el token sirve para escribir en este repositorio */
export async function checkToken(t) {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${t}` },
    })
    if (!r.ok) return false
    const j = await r.json()
    return j.permissions ? Boolean(j.permissions.push) : true
  } catch { return false }
}

async function readIndex() {
  const r = await fetch(`${API}/gifts.json?ref=${BRANCH}&t=${Date.now()}`, { headers: headers(false) })
  if (r.status === 404) return { idx: {}, sha: null }
  if (!r.ok) throw new Error('No se pudo leer de GitHub (' + r.status + ')')
  const j = await r.json()
  return { idx: JSON.parse(decode(j.content)), sha: j.sha }
}

async function put(path, b64, message, sha) {
  const r = await fetch(`${API}/${path}`, {
    method: 'PUT',
    headers: { ...headers(false), 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: b64, branch: BRANCH, ...(sha ? { sha } : {}) }),
  })
  if (!r.ok) {
    const e = new Error(
      r.status === 401 || r.status === 403 || r.status === 404
        ? 'El token no tiene permiso para guardar en este repositorio.'
        : r.status === 409 || r.status === 422 ? 'conflict' : 'GitHub respondió ' + r.status)
    throw e
  }
}

/** Devuelve { [día]: { phrase, photo } } */
export async function loadGifts() {
  if (remote) {
    const { idx } = await readIndex()
    return Object.fromEntries(Object.entries(idx).map(([d, g]) => [d, { phrase: g.phrase || '', photo: g.photo ? RAW + g.photo : '' }]))
  }
  try { return JSON.parse(localStorage.getItem('adviento-gifts') || '{}') } catch { return {} }
}

/** Guarda (o borra, si no hay frase ni foto) el regalo de un día. `file` es la foto nueva ya comprimida. */
export async function saveGift(day, { phrase, photo, file }) {
  const empty = !phrase && !photo && !file
  if (remote) {
    let rel = photo && photo.startsWith(RAW) ? photo.slice(RAW.length) : ''
    if (file) {
      rel = `fotos/dia-${day}-${Date.now()}.jpg`
      const b64 = (await blobToDataURL(file)).split(',')[1]
      await put(rel, b64, `Foto del día ${day}`)
    }
    for (let t = 0; t < 2; t++) {
      const { idx, sha } = await readIndex()
      if (empty) delete idx[day]
      else idx[day] = { phrase, photo: rel }
      try { await put('gifts.json', encode(JSON.stringify(idx, null, 1)), `Regalo del día ${day}`, sha); return }
      catch (e) { if (e.message !== 'conflict' || t) throw e }
    }
    return
  }
  const all = await loadGifts()
  if (empty) delete all[day]
  else all[day] = { phrase, photo: file ? await blobToDataURL(file) : photo }
  try { localStorage.setItem('adviento-gifts', JSON.stringify(all)) }
  catch { throw new Error('Las fotos pesan demasiado para guardarlas en este navegador.') }
}
