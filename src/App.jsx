import { useCallback, useEffect, useState } from 'react'
import Snow from './components/Snow'
import Intro from './components/Intro'
import Calendar from './components/Calendar'
import Sheet from './components/Sheet'
import Admin from './components/Admin'
import { loadGifts } from './lib/gifts'
import { unlockedDays } from './lib/dates'

const KEY = 'adviento-abiertos'
const readOpened = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [opened, setOpened] = useState(readOpened)
  const [gifts, setGifts] = useState({})
  const [day, setDay] = useState(null)
  const [admin, setAdmin] = useState(() => location.hash === '#admin')
  const unlocked = unlockedDays()

  const refresh = useCallback(() => loadGifts().then(setGifts).catch(() => {}), [])

  useEffect(() => {
    refresh()
    const onVis = () => { if (!document.hidden) refresh() }
    const onHash = () => { if (location.hash === '#admin') setAdmin(true) }
    document.addEventListener('visibilitychange', onVis)
    addEventListener('hashchange', onHash)
    return () => { document.removeEventListener('visibilitychange', onVis); removeEventListener('hashchange', onHash) }
  }, [refresh])

  function openDay(d) {
    setDay(d)
    if (d <= unlocked && !opened.includes(d)) {
      const next = [...opened, d]
      setOpened(next)
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* sin almacenamiento */ }
    }
  }

  function closeAdmin() {
    setAdmin(false)
    if (location.hash === '#admin') history.replaceState(null, '', location.pathname + location.search)
  }

  return (
    <>
      <div id="desktop"><div>Este regalo está hecho solo para celulares 💌<span>Ábrelo desde tu móvil para ver la sorpresa.</span></div></div>
      <Snow />
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <Calendar opened={opened} unlocked={unlocked} onDay={openDay} onSecret={() => setAdmin(true)} />
      <Sheet day={day} unlocked={unlocked} gift={day ? gifts[day] : null} onClose={() => setDay(null)} />
      {admin && <Admin gifts={gifts} onSaved={refresh} onClose={closeAdmin} />}
    </>
  )
}
