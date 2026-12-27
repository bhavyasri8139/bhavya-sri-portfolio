import { useState } from "react"
import Reel, { Marquee } from "./components/Reel"
import Sidebar from "./components/Sidebar"
import "./template.css"
import "./themes.css"
import { Network, Controls, Intro } from "./components/Motion"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Internships from "./components/Internships"
import Certifications from "./components/Certifications"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import { Background, ScrollProgress, Reveal } from "./components/Effects"

const sections = [About, Skills, Projects, Internships, Certifications, Contact]

function App() {
  const [ready, setReady] = useState(false)
  if (!ready) return <Reel onDone={() => setReady(true)} />

  return (
    <div className="min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Background />
      <Network />
      <Intro />
      <Controls />
      <Sidebar />

      <main className="content">
        {sections.map((Section, i) => (
          <Reveal key={i} >
            <Section />
            <Marquee />
          </Reveal>
        ))}
      </main>

      <Footer />
    </div>
  )
}

export default App
