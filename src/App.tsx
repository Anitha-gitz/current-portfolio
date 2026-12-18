import { useState } from "react"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import About from "./sections/About"
import Hero from "./sections/Hero"
import Experience from "./sections/Experience"
import Education from "./sections/Education"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
import Contact from "./sections/Contact"

function App() {
  const [projectFilter, setProjectFilter] = useState<string>('All')
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null)

  const handleSelectProjectFromSkills = (projectName: string) => {
    setProjectFilter('All')
    setActiveProjectName(projectName)
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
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
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
