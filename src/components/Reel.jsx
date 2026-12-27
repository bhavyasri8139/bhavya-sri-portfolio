import { useEffect, useState } from "react"
import "./Reel.css"

const frames = ["Python", "SQL", "Machine Learning", "AWS Cloud", "Data Analytics", "Generative AI", "Flask", "ETL", "Projects", "Internships"]

const boot = ["Initializing interface", "Loading skills and projects", "Syncing certifications", "Welcome to Bhavya's portfolio"]

export default function Boot({ onDone }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => (i < boot.length - 1 ? setI(i + 1) : onDone()), i === boot.length - 1 ? 1100 : 650)
    return () => clearTimeout(id)
  }, [i, onDone])
  return (
    <div className="hud">
      <div className="sparks">{Array.from({ length: 36 }, (_, n) => <s key={n} style={{ left: `${(n * 37) % 100}%`, animationDelay: `${-(n % 9) * 0.5}s`, animationDuration: `${3 + (n % 5)}s` }} />)}</div>
      <div className="rings"><i /><i /><i /><u /><u /><div className="face"><img src="/profile.png" alt="Bhavya Sri Veerla" /></div></div>
      <p key={i}>{boot[i]}</p>
      <div className="bar"><span style={{ width: `${((i + 1) / boot.length) * 100}%` }} /></div>
      <button onClick={onDone}>Skip intro</button>
    </div>
  )
}

export function Marquee() {
  const row = frames.slice(0, 8).map((f) => <span key={f}>{f}</span>)
  return <div className="marquee" aria-hidden="true"><div>{row}{row}</div></div>
}
