const flakes = Array.from({ length: 16 }, (_, i) => ({
  left: `${i * 6.4 + 2}%`, fontSize: 10 + (i % 3) * 5,
  animationDuration: `${9 + (i % 5) * 3}s`, animationDelay: `-${i * 1.3}s`,
}))
const glitter = Array.from({ length: 14 }, (_, j) => ({
  left: `${j * 7.3 + 3}%`, fontSize: 11 + (j % 4) * 5,
  animationDuration: `${7 + (j % 5) * 2.5}s,1.1s`, animationDelay: `-${j * 1.7}s,-${j * 0.3}s`,
}))

export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((s, i) => <i key={'f' + i} style={s}>❄</i>)}
      {glitter.map((s, j) => <b key={'g' + j} style={s}>{j % 3 ? '✦' : '✧'}</b>)}
    </div>
  )
}
