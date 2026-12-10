import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Internships from "./components/Internships"
import Certifications from "./components/Certifications"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import { Background, ScrollProgress, ProfilePhoto, Reveal } from "./components/Effects"

const sections = [About, Skills, Projects, Internships, Certifications, Contact]

function App() {
  return (
    <div className="min-h-screen bg-slate-950 overflow-x-clip">
      <ScrollProgress />
      <Background />
      <Navbar />

      <main>
        <div className="grid items-center lg:grid-cols-[1fr_auto] lg:pr-16">
          <div className="min-w-0 fx-enter">
            <Hero />
          </div>
          <ProfilePhoto />
        </div>

        {sections.map((Section, i) => (
          <Reveal key={i} from={i % 2 ? "right" : "left"}>
            <Section />
          </Reveal>
        ))}
      </main>

      <Footer />
    </div>
  )
}

export default App
