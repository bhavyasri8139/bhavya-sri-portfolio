import { useEffect, useState } from "react"
import { Typing } from "./Motion"

const links = ["about", "skills", "projects", "internships", "certifications", "contact"]

export default function Sidebar() {
  const [active, setActive] = useState("about")
  useEffect(() => {
    const update = () => {
      const passed = links.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < 200)
      setActive(passed.at(-1) || "about")
    }
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return (
    <header id="home" className="side">
      <img src="/profile.png" alt="Bhavya Sri Veerla" />
      <h1>Bhavya Sri Veerla</h1>
      <Typing />
      <p>I build practical solutions with data, machine learning and cloud technologies.</p>
      <nav>
        {links.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
      <div className="social">
        <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        <a href="https://github.com/bhavyasri8139" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/veerla-bhavya-sri-6ba9152b9/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:bhavyasriveerla@gmail.com">Email</a>
      </div>
    </header>
  )
}
