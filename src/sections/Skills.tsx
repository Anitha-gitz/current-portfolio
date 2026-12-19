import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  Laptop,
  Layers3,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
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
  sparkles: Sparkles,
  wrench: Wrench,
  laptop: Laptop,
  users: Users,
}

interface FallingCapsule {
  label: string
  skillKey: string
  left: string
  bottom: number
  rotate: number
  delay: number
  borderColor: string
  textColor: string
  bg: string
  vertical?: boolean
}

// 21 skill capsules stacked cleanly with varied vibrant borders
const fallingCapsules: FallingCapsule[] = [
  // Row 1 (bottom foundation)
  { label: 'PHP', skillKey: 'PHP', left: '3%', bottom: 14, rotate: -2, delay: 0.06, borderColor: '#F2C14E', textColor: '#FFD466', bg: 'rgba(242,193,78,0.12)' },
  { label: 'LARAVEL', skillKey: 'Laravel (MVC)', left: '21%', bottom: 14, rotate: 1, delay: 0.14, borderColor: '#F472B6', textColor: '#FBCFE8', bg: 'rgba(190,24,93,0.22)' },
  { label: 'NODE.JS', skillKey: 'Node.js', left: '47%', bottom: 14, rotate: -1, delay: 0.22, borderColor: '#4ADE80', textColor: '#BBF7D0', bg: 'rgba(22,101,52,0.24)' },

  // Row 2
  { label: 'REACT.JS', skillKey: 'React.js', left: '4%', bottom: 60, rotate: 4, delay: 0.32, borderColor: '#38BDF8', textColor: '#BAE6FD', bg: 'rgba(3,105,161,0.22)' },
  { label: 'MYSQL', skillKey: 'MySQL', left: '31%', bottom: 58, rotate: -5, delay: 0.42, borderColor: '#FB923C', textColor: '#FED7AA', bg: 'rgba(154,52,18,0.22)' },
  { label: 'MONGODB', skillKey: 'MongoDB', left: '53%', bottom: 62, rotate: 6, delay: 0.5, borderColor: '#34D399', textColor: '#A7F3D0', bg: 'rgba(6,95,70,0.24)' },

  // Row 3
  { label: 'TYPESCRIPT', skillKey: 'TypeScript', left: '2%', bottom: 110, rotate: -6, delay: 0.6, borderColor: '#60A5FA', textColor: '#BFDBFE', bg: 'rgba(30,64,175,0.22)' },
  { label: 'EXPRESS.JS', skillKey: 'Express.js', left: '34%', bottom: 112, rotate: 3, delay: 0.68, borderColor: '#A78BFA', textColor: '#DDD6FE', bg: 'rgba(91,33,182,0.22)' },
  { label: 'CSS3', skillKey: 'CSS3', left: '63%', bottom: 114, rotate: -10, delay: 0.76, borderColor: '#2DD4BF', textColor: '#99F6E4', bg: 'rgba(17,94,89,0.22)' },

  // Row 4
  { label: 'TAILWIND', skillKey: 'Tailwind CSS', left: '6%', bottom: 160, rotate: 6, delay: 0.86, borderColor: '#22D3EE', textColor: '#A5F3FC', bg: 'rgba(21,94,117,0.22)' },
  { label: 'REST APIs', skillKey: 'REST APIs', left: '36%', bottom: 162, rotate: -4, delay: 0.94, borderColor: '#FBBF24', textColor: '#FDE68A', bg: 'rgba(146,64,14,0.22)' },
  { label: 'GITHUB', skillKey: 'GitHub', left: '60%', bottom: 168, rotate: 8, delay: 1.02, borderColor: '#E2E8F0', textColor: '#F1F5F9', bg: 'rgba(51,65,85,0.28)' },

  // Row 5
  { label: 'JAVASCRIPT', skillKey: 'JavaScript', left: '4%', bottom: 212, rotate: -3, delay: 1.12, borderColor: '#FACC15', textColor: '#FEF08A', bg: 'rgba(133,77,14,0.24)' },
  { label: 'HTML5', skillKey: 'HTML5', left: '36%', bottom: 214, rotate: 5, delay: 1.2, borderColor: '#FB7185', textColor: '#FECDD3', bg: 'rgba(159,18,57,0.22)' },
  { label: 'GIT', skillKey: 'Git', left: '58%', bottom: 216, rotate: -6, delay: 1.28, borderColor: '#E879F9', textColor: '#F5D0FE', bg: 'rgba(112,26,117,0.22)' },

  // Row 6
  { label: 'BOOTSTRAP', skillKey: 'Bootstrap', left: '6%', bottom: 264, rotate: 4, delay: 1.38, borderColor: '#C084FC', textColor: '#E9D5FF', bg: 'rgba(88,28,135,0.24)' },
  { label: 'ASP.NET / C#', skillKey: 'ASP.NET / C#', left: '38%', bottom: 266, rotate: -4, delay: 1.46, borderColor: '#818CF8', textColor: '#C7D2FE', bg: 'rgba(55,48,163,0.24)' },

  // Row 7
  { label: 'REACT NATIVE', skillKey: 'React Native', left: '12%', bottom: 318, rotate: -2, delay: 1.56, borderColor: '#38BDF8', textColor: '#E0F2FE', bg: 'rgba(14,116,144,0.26)' },
  { label: 'GEMINI API', skillKey: 'Google Gemini', left: '47%', bottom: 318, rotate: 5, delay: 1.64, borderColor: '#F472B6', textColor: '#FCE7F3', bg: 'rgba(131,24,67,0.26)' },

  // Vertical side tubes (right wall, inspired by reference image)
  { label: 'SQL SERVER', skillKey: 'SQL Server', left: '80%', bottom: 14, rotate: 0, delay: 0.55, borderColor: '#F87171', textColor: '#FECACA', bg: 'rgba(127,29,29,0.26)', vertical: true },
  { label: 'CLAUDE AI', skillKey: 'Claude', left: '89.5%', bottom: 14, rotate: 0, delay: 0.85, borderColor: '#F2C14E', textColor: '#FFE08A', bg: 'rgba(126,42,84,0.34)', vertical: true },
]

interface SectorChartMetric {
  label: string
  value: number
}

interface SectorAnalytics {
  id: string
  label: string
  chartType: 'bar' | 'line'
  summary: string
  metrics: SectorChartMetric[]
}

const sectorAnalytics: SectorAnalytics[] = [
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    chartType: 'bar',
    summary: 'Catalog speed, mobile checkout clarity, and secure order persistence drive delivery.',
    metrics: [
      { label: 'Client Exp.', value: 92 },
      { label: 'Base Core', value: 84 },
      { label: 'Security', value: 80 },
      { label: 'Data Store', value: 88 },
      { label: 'Deadline', value: 78 },
    ],
  },
  {
    id: 'pos',
    label: 'POS Order',
    chartType: 'line',
    summary: 'Fast billing accuracy, low-latency SQL transactions, and strict validation under peak hours.',
    metrics: [
      { label: 'Client Exp.', value: 86 },
      { label: 'Base Core', value: 92 },
      { label: 'Security', value: 82 },
      { label: 'Data Store', value: 94 },
      { label: 'Deadline', value: 90 },
    ],
  },
  {
    id: 'erp',
    label: 'ERP Software',
    chartType: 'bar',
    summary: 'Multi-role access, relational audit trails, and clean tabular UX across dense workflows.',
    metrics: [
      { label: 'Client Exp.', value: 84 },
      { label: 'Base Core', value: 90 },
      { label: 'Security', value: 95 },
      { label: 'Data Store', value: 96 },
      { label: 'Deadline', value: 82 },
    ],
  },
  {
    id: 'promotional',
    label: 'Promotional',
    chartType: 'line',
    summary: 'Tight campaign timelines paired with responsive brand storytelling and easy CMS updates.',
    metrics: [
      { label: 'Client Exp.', value: 95 },
      { label: 'Base Core', value: 74 },
      { label: 'Security', value: 68 },
      { label: 'Data Store', value: 66 },
      { label: 'Deadline', value: 94 },
    ],
  },
  {
    id: 'seo',
    label: 'SEO',
    chartType: 'bar',
    summary: 'Semantic HTML, meta hierarchy, asset speed, and clean URL structures for discoverability.',
    metrics: [
      { label: 'Client Exp.', value: 90 },
      { label: 'Base Core', value: 88 },
      { label: 'Security', value: 72 },
      { label: 'Data Store', value: 60 },
      { label: 'Deadline', value: 85 },
    ],
  },
]

interface SkillsProps {
  onSelectProject?: (projectName: string) => void
}

function Skills({ onSelectProject }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedSkill, setSelectedSkill] = useState<string>('Node.js')
  const [dropKey, setDropKey] = useState(0)
  const [activeSectorId, setActiveSectorId] = useState(sectorAnalytics[0].id)

  const chamberRef = useRef<HTMLDivElement | null>(null)
  const isChamberInView = useInView(chamberRef, { once: true, amount: 0.15 })

  const filteredGroups =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory)

  const activeDetail = skillDetails[selectedSkill]
  const currentSector =
    sectorAnalytics.find((s) => s.id === activeSectorId) ?? sectorAnalytics[0]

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

  // Pointed line chart SVG coordinates (taller, roomier view)
  const svgW = 380
  const svgH = 205
  const padX = 28
  const padTop = 24
  const padBottom = 30
  const chartW = svgW - padX * 2
  const chartH = svgH - padTop - padBottom

  const linePoints = currentSector.metrics.map((m, idx) => {
    const x = padX + (idx / (currentSector.metrics.length - 1)) * chartW
    const y = padTop + chartH - (m.value / 100) * chartH
    return { ...m, x, y }
  })
  const polylineString = linePoints.map((p) => `${p.x},${p.y}`).join(' ')
  const areaPath = `M ${padX},${padTop + chartH} L ${polylineString.replace(/ /g, ' L ')} L ${padX + chartW},${padTop + chartH} Z`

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
              Interactive stack explorer on the left paired with falling
              skill-capsule tablets and sector analytics charts on the right.
            </p>
          </ScrollReveal>
        </div>

        {/* Split Layout: Existing Interactive Skills (Left) + Falling Tubes & Sector Chart (Right) */}
        <div className="skills-split-layout">
          {/* Left Column */}
          <div className="skills-left-col">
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
            </div>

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

            <div className="skills-grid compact-grid">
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
                      <Icon size={20} strokeWidth={1.6} />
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

          {/* Right Column: Falling 16 Capsule Tubes + Knowledge Sector Chart */}
          <div className="skills-right-col">
            <div className="capsule-chamber-frame">
              <div className="capsule-chamber-top">
                <span className="capsule-chamber-label">[ STACK CAPSULES · {fallingCapsules.length} ]</span>
                <button
                  type="button"
                  className="capsule-replay-btn"
                  onClick={() => setDropKey((k) => k + 1)}
                  title="Drop capsules again"
                >
                  <RotateCcw size={13} />
                  <span>Replay Drop</span>
                </button>
              </div>

              <div className="capsule-chamber" ref={chamberRef}>
                <div className="capsule-chamber-glow" aria-hidden="true" />
                <span className="capsule-chamber-hint">
                  Scroll to drop · Click any capsule
                </span>

                {fallingCapsules.map((cap) => {
                  const isActive = selectedSkill === cap.skillKey
                  const shouldDrop = isChamberInView || dropKey > 0
                  return (
                    <motion.button
                      key={`${dropKey}-${cap.label}`}
                      type="button"
                      className={`skill-capsule ${cap.vertical ? 'vertical' : ''} ${isActive ? 'selected' : ''}`}
                      style={{
                        left: cap.left,
                        bottom: `${cap.bottom}px`,
                        borderColor: isActive ? '#F2C14E' : cap.borderColor,
                        color: isActive ? '#0B0910' : cap.textColor,
                        background: isActive ? '#F2C14E' : cap.bg,
                      }}
                      initial={{ y: -420, opacity: 0, rotate: cap.rotate - 24 }}
                      animate={
                        shouldDrop
                          ? { y: 0, opacity: 1, rotate: cap.rotate }
                          : { y: -420, opacity: 0, rotate: cap.rotate - 24 }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 112,
                        damping: 14,
                        mass: 1.25,
                        delay: cap.delay,
                      }}
                      whileHover={{ scale: 1.08, zIndex: 25 }}
                      onClick={() => setSelectedSkill(cap.skillKey)}
                    >
                      {cap.label}
                    </motion.button>
                  )
                })}
              </div>

              <div className="capsule-chamber-footer">
                <span>NODE.JS · PHP · LARAVEL · MERN</span>
                <span>INTERACTIVE</span>
              </div>
            </div>

            {/* Knowledge Sector Interactive Chart (fills empty space below drop box) */}
            <div className="sector-chart-card">
              <div className="sector-chart-top">
                <div className="sector-chart-title">
                  {currentSector.chartType === 'bar' ? (
                    <BarChart3 size={15} />
                  ) : (
                    <TrendingUp size={15} />
                  )}
                  <span>KNOWLEDGE SECTOR METRICS</span>
                </div>
                <span className="sector-chart-mode">
                  {currentSector.chartType === 'bar' ? 'BAR CHART' : 'POINTED CHART'}
                </span>
              </div>

              <div className="sector-badge-filters" role="tablist" aria-label="Knowledge sector charts">
                {sectorAnalytics.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSectorId === sec.id}
                    className={`sector-badge-btn ${activeSectorId === sec.id ? 'active' : ''}`}
                    onClick={() => setActiveSectorId(sec.id)}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSector.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="sector-chart-summary">{currentSector.summary}</p>

                  {currentSector.chartType === 'bar' ? (
                    <div className="mini-bar-chart" aria-label={`${currentSector.label} bar chart`}>
                      {currentSector.metrics.map((metric, idx) => (
                        <div className="mini-bar-row" key={metric.label}>
                          <span className="mini-bar-label">{metric.label}</span>
                          <div className="mini-bar-track">
                            <motion.div
                              className={`mini-bar-fill tone-${idx % 3}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${metric.value}%` }}
                              transition={{ duration: 0.55, delay: idx * 0.06, ease: 'easeOut' }}
                            />
                          </div>
                          <span className="mini-bar-val">{metric.value}%</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mini-line-chart" aria-label={`${currentSector.label} pointed line chart`}>
                      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="sector-svg-chart">
                        <defs>
                          <linearGradient id="sectorLineArea" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#F2C14E" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#7E2A54" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        {[25, 50, 75, 100].map((tick) => {
                          const gy = padTop + chartH - (tick / 100) * chartH
                          return (
                            <line
                              key={tick}
                              x1={padX}
                              x2={svgW - padX}
                              y1={gy}
                              y2={gy}
                              stroke="rgba(255,255,255,0.08)"
                              strokeDasharray="3 4"
                            />
                          )
                        })}
                        <motion.path
                          d={areaPath}
                          fill="url(#sectorLineArea)"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.45 }}
                        />
                        <motion.polyline
                          points={polylineString}
                          fill="none"
                          stroke="#F2C14E"
                          strokeWidth="2.4"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                        />
                        {linePoints.map((pt) => (
                          <g key={pt.label}>
                            <circle cx={pt.x} cy={pt.y} r="4.5" fill="#7E2A54" stroke="#F2C14E" strokeWidth="2" />
                            <text
                              x={pt.x}
                              y={pt.y - 9}
                              textAnchor="middle"
                              fill="#FFD466"
                              fontSize="9"
                              fontWeight="700"
                            >
                              {pt.value}%
                            </text>
                            <text
                              x={pt.x}
                              y={svgH - 6}
                              textAnchor="middle"
                              fill="#B9ADB6"
                              fontSize="9"
                            >
                              {pt.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills
