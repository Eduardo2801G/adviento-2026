// Cuántos días de diciembre 2026 ya se pueden abrir
export function unlockedDays(now = new Date()) {
  if (now.getFullYear() > 2026) return 24
  if (now.getFullYear() < 2026 || now.getMonth() < 11) return 0
  return Math.min(now.getDate(), 24)
}

// Tiempo que falta para Navidad (null si ya llegó)
export function untilChristmas(now = new Date()) {
  const t = new Date(2026, 11, 25)
  if (now >= t) return null
  let d = new Date(now), m = 0
  for (;;) {
    const x = new Date(d)
    x.setMonth(x.getMonth() + 1)
    if (x <= t) { d = x; m++ } else break
  }
  const ms = t - d
  return { m, d: Math.floor(ms / 864e5), h: Math.floor((ms % 864e5) / 36e5) }
}
