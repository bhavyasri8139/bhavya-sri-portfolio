import { useEffect, useRef, useState } from "react"
import "./Effects.css"

export function ScrollProgress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setWidth(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return <div className="fx-progress" style={{ width: `${width}%` }} />
}

export function Background() {
  return (
    <div className="fx-bg" aria-hidden="true">
      <span /><span /><span />
    </div>
  )
}

export function ProfilePhoto() {
  const [missing, setMissing] = useState(false)
  return (
    <div className="fx-photo">
      <div className="fx-ring" />
      {missing ? (
        <div className="fx-face fx-initials">BS</div>
      ) : (
        <img
          className="fx-face"
          src="/profile.jpg"
          alt="Venkata Bhavya Sri Veerla"
          onError={() => setMissing(true)}
        />
      )}
      <span className="fx-chip" style={{ top: "8%", left: "-8%" }}>Python</span>
      <span className="fx-chip" style={{ top: "62%", right: "-10%" }}>AI &amp; ML</span>
      <span className="fx-chip" style={{ bottom: "-2%", left: "8%" }}>SQL</span>
    </div>
  )
}

export function Reveal({ children, from = "left" }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { rootMargin: "0px 0px -80px 0px" })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={`fx-reveal fx-${from} ${shown ? "fx-shown" : ""}`}>
      {children}
    </div>
  )
}
