import { useState } from "react"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import PageLoader from "./components/PageLoader"
import About from "./sections/About"
import Hero from "./sections/Hero"
import Experience from "./sections/Experience"
import WebDeveloper from "./sections/WebDeveloper"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
import Education from "./sections/Education"
import Contact from "./sections/Contact"
import Chatbot from "./components/Chatbot"

function App() {
  const [projectFilter, setProjectFilter] = useState<string>('All')
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null)

  const handleSelectProjectFromSkills = (projectName: string) => {
    setProjectFilter('All')
    setActiveProjectName(projectName)
  }

  return (
    <>
      <PageLoader />
      <div className="ambient-bg" aria-hidden="true">
        <span className="ambient-orb orb-wine" />
        <span className="ambient-orb orb-gold" />
        <span className="ambient-orb orb-plum" />
        <span className="ambient-grid" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <WebDeveloper />
        <Skills onSelectProject={handleSelectProjectFromSkills} />
        <Projects
          activeFilter={projectFilter}
          onFilterChange={(filter) => {
            setProjectFilter(filter)
            setActiveProjectName(null)
          }}
          activeProjectName={activeProjectName}
          onToggleProject={(name) =>
            setActiveProjectName((current) => (current === name ? null : name))
          }
        />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}

export default App
