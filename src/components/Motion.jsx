import { useEffect, useRef, useState } from "react"

const still = () => document.documentElement.classList.contains("calm")

export function Network() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d")
    const mouse = { x: -999, y: -999 }
    let dots = [], frame, accent
    const size = () => {
      c.width = innerWidth; c.height = innerHeight
      const n = Math.min(80, Math.floor((innerWidth * innerHeight) / 17000))
      dots = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height,
        vx: (Math.random() - 0.5) * 1.1, vy: (Math.random() - 0.5) * 1.1 }))
    }
    const line = (a, b, d, max) => {
      x.strokeStyle = accent; x.globalAlpha = (1 - d / max) * 0.45
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke()
    }
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height)
      accent = getComputedStyle(document.documentElement).getPropertyValue("--a")
      dots.forEach((p, i) => {
        const k = still() ? 0 : 1
        p.x += p.vx * k; p.y += p.vy * k
        if (p.x < 0 || p.x > c.width) p.vx *= -1
        if (p.y < 0 || p.y > c.height) p.vy *= -1
        x.fillStyle = accent; x.globalAlpha = 0.8
        x.beginPath(); x.arc(p.x, p.y, 1.8, 0, 7); x.fill()
        dots.slice(i + 1).forEach((q) => {
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 130) {
            line(p, q, d, 130)
            if ((i + dots.indexOf(q)) % 11 === 0) {
              const t = (performance.now() / 1400 + i / 7) % 1
              x.globalAlpha = 1; x.fillStyle = accent; x.shadowColor = accent; x.shadowBlur = 12
              x.beginPath(); x.arc(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 2.6, 0, 7); x.fill()
              x.shadowBlur = 0
            }
          }
        })
        const m = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (m < 190) line(p, mouse, m, 190)
      })
      frame = requestAnimationFrame(draw)
    }
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY
      const card = e.target.closest?.(".content article, .content [class*='rounded-2xl']")
      if (card) { const r = card.getBoundingClientRect()
        card.style.setProperty("--mx", `${e.clientX - r.left}px`); card.style.setProperty("--my", `${e.clientY - r.top}px`) } }
    size(); draw()
    addEventListener("resize", size); addEventListener("pointermove", move)
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); removeEventListener("pointermove", move) }
  }, [])
  return <><div className="floor" aria-hidden="true" /><canvas ref={ref} className="net" aria-hidden="true" /></>
}

const words = ["AI & Data Science Student", "Machine Learning Builder", "Cloud & Data Enthusiast"]

export function Typing() {
  const [t, setT] = useState({ w: 0, n: words[0].length, del: false })
  useEffect(() => {
    if (still()) return
    const full = words[t.w].length
    const id = setTimeout(() => setT(
      !t.del && t.n === full ? { ...t, del: true }
      : t.del && t.n === 0 ? { w: (t.w + 1) % words.length, n: 0, del: false }
      : { ...t, n: t.n + (t.del ? -1 : 1) }
    ), !t.del && t.n === full ? 1800 : t.del ? 35 : 70)
    return () => clearTimeout(id)
  }, [t])
  return <p className="role">{words[t.w].slice(0, t.n)}<span className="caret" /></p>
}

const themes = [["gold", "Graphite gold"], ["red", "Grey red"], ["ocean", "Teal night"], ["plum", "Plum rose"]]

export function Controls() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || "gold" } catch { return "gold" } })
  const [calm, setCalm] = useState(false)
  const [day, setDay] = useState(false)
  useEffect(() => { document.documentElement.dataset.mode = day ? "day" : "night" }, [day])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem("theme", theme) } catch { /* storage blocked */ }
  }, [theme])
  useEffect(() => { document.documentElement.classList.toggle("calm", calm) }, [calm])
  return (
    <>
    <button className="mode" onClick={() => setDay(!day)} aria-label={day ? "Switch to night mode" : "Switch to day mode"}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {day ? <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" /></>}
      </svg>
    </button>
    <div className="controls">
      {themes.map(([id, name]) => (
        <button key={id} className={`dot dot-${id}`} title={name} aria-label={name} aria-pressed={theme === id} onClick={() => setTheme(id)} />
      ))}
      <button className="pause" onClick={() => setCalm(!calm)}>{calm ? "Play motion" : "Pause motion"}</button>
    </div>
    </>
  )
}

export function Intro() {
  const [clip, setClip] = useState({ n: 0, name: "" })
  useEffect(() => {
    const click = (e) => {
      const link = e.target.closest?.('a[href^="#"]')
      if (link && !still()) setClip((c) => ({ n: c.n + 1, name: link.hash.slice(1) }))
    }
    addEventListener("click", click)
    return () => removeEventListener("click", click)
  }, [])
  return (
    <>
      <div className="intro" aria-hidden="true">
        <div className="back" />
        <div className="shot"><img src="/profile.png" alt="" /></div>
        <h2><b><span>Bhavya Sri</span></b><b><span>Veerla</span></b><small>AI and Data Science</small></h2>
      </div>
      {clip.n > 0 && <div key={clip.n} className={`clip reel-${clip.n % 3}`} aria-hidden="true"><b>{clip.name}</b></div>}
    </>
  )
}
