import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Database,
  Laptop,
  Layers3,
  Workflow,
  Wrench,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import {
  skillCategories,
  skillDetails,
  skillGroups,
} from '../data/portfolio'

const iconMap = {
  code: Code2,
  layers: Layers3,
  database: Database,
  workflow: Workflow,
  wrench: Wrench,
  laptop: Laptop,
}

interface SkillsProps {
  onSelectProject?: (projectName: string) => void
}

function Skills({ onSelectProject }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedSkill, setSelectedSkill] = useState<string>('Laravel')

  const filteredGroups =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory)

  const activeDetail = skillDetails[selectedSkill]

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    const nextGroup =
      category === 'All'
        ? skillGroups[0]
        : skillGroups.find((g) => g.category === category)

    if (nextGroup && !nextGroup.skills.includes(selectedSkill)) {
      setSelectedSkill(nextGroup.skills[0])
    }
  }

  const handleProjectJump = (projectName: string) => {
    onSelectProject?.(projectName)
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="skills-section section-padding" id="skills">
      <div className="skills-container">

        <ScrollReveal>
          <div className="section-label">
            <span>04 / SKILLS</span>
            <span>MY TECHNICAL TOOLKIT</span>
          </div>
        </ScrollReveal>

        <div className="skills-header">
          <ScrollReveal>
            <div>
              <p className="skills-eyebrow">WHAT I WORK WITH</p>
              <h2>
                Technologies behind <span>my work.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="skills-intro">
              Filter by engineering layer or click any skill tag to inspect how
              it is applied across production applications.
            </p>
          </ScrollReveal>
        </div>

        {/* Interactive Category Filters */}
        <div className="skills-toolbar">
          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
            {skillCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`skill-filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="skills-hint">
            Click any skill pill to inspect details
          </span>
        </div>

        {/* Interactive Skill Inspector */}
        <AnimatePresence mode="wait">
          {activeDetail && (
            <motion.div
              key={activeDetail.name}
              className="skill-inspector"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="skill-inspector-top">
                <div className="skill-inspector-title">
                  <h3>{activeDetail.name}</h3>
                  <span className="skill-inspector-badge">
                    {activeDetail.usage}
                  </span>
                </div>
                <span className="skill-inspector-cat">
                  {activeDetail.category.toUpperCase()}
                </span>
              </div>

              <p>{activeDetail.summary}</p>

              {activeDetail.relatedProjects.length > 0 && (
                <div className="skill-inspector-projects">
                  <span>APPLIED IN:</span>
                  {activeDetail.relatedProjects.map((projectName) => (
                    <button
                      key={projectName}
                      type="button"
                      className="skill-project-jump"
                      onClick={() => handleProjectJump(projectName)}
                    >
                      {projectName}
                      <ArrowUpRight size={13} />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredGroups.map((group) => {
            const Icon = iconMap[group.iconName]

            return (
              <motion.article
                layout
                key={group.number}
                className="skill-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="skill-card-top">
                  <span className="skill-number">
                    {group.number} · {group.levelLabel}
                  </span>
                  <Icon size={22} strokeWidth={1.6} />
                </div>

                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      className={`skill-tag-btn ${selectedSkill === skill ? 'active' : ''}`}
                      onClick={() => setSelectedSkill(skill)}
                      aria-pressed={selectedSkill === skill}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Skills
