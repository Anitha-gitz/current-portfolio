export interface ExpertiseItem {
  number: string
  title: string
  description: string
  tag: string
  iconName: 'code' | 'panels' | 'database' | 'workflow'
}

export interface ProcessStep {
  step: string
  title: string
  description: string
}

export interface ExperienceItem {
  status: string
  role: string
  company: string
  period: string
  location: string
  description: string
  responsibilities: string[]
  highlights: { value: string; label: string }[]
  technologies: string[]
}

export interface SectorDeepDive {
  id: string
  number: string
  title: string
  shortLabel: string
  domainFocus: string
  explanation: string
  architecture: string[]
  problem: string
  solution: string
  stack: string[]
}

export interface WebDevPillar {
  number: string
  title: string
  subtitle: string
  description: string
  points: string[]
  iconName: 'layout' | 'bug' | 'users' | 'layers'
}

export interface EducationItem {
  number: string
  type: string
  score: string
  period: string
  title: string
  institution: string
  location: string
  description: string
  highlights: string[]
}

export interface CertificateItem {
  title: string
  issuer: string
  tag: string
}

export interface SkillGroup {
  number: string
  category: 'Backend' | 'Frontend' | 'Database & APIs' | 'AI & Tools' | 'Engineering & Soft Skills'
  title: string
  levelLabel: string
  description: string
  iconName: 'code' | 'layers' | 'database' | 'workflow' | 'sparkles' | 'wrench' | 'laptop' | 'users'
  skills: string[]
}

export interface SkillDetail {
  name: string
  category: string
  usage: string
  summary: string
  relatedProjects: string[]
}

export interface ProjectItem {
  number: string
  name: string
  category: string
  stackGroup: 'Laravel & PHP' | 'MERN & React'
  year: string
  role: string
  status: string
  iconName: 'building' | 'shopping' | 'paintbrush' | 'briefcase' | 'monitor'
  summary: string
  overview: string
  details: string
  contribution: string
  highlights: string[]
  technologies: string[]
}

export interface AcademicProjectItem {
  number: string
  name: string
  type: string
  period: string
  featured?: boolean
  badge?: string
  summary: string
  details: string
  highlights: string[]
  technologies: string[]
  iconName: 'smartphone' | 'shield' | 'cake' | 'checksquare' | 'car'
}

export interface LearningProjectItem {
  number: string
  name: string
  tag: string
  summary: string
  learnings: string[]
  technologies: string[]
  iconName: 'bot' | 'lock' | 'globe'
}

export const profileMeta = {
  brand: 'Anitha',
  fullName: 'Anitha S',
  displayFullName: 'Anitha Subburaj',
  roleSummary: 'Full-Stack Developer',
  experienceYears: '1.5+',
  availability: 'IMMEDIATE JOINER · OPEN TO WORK',
  phone: '9597722709',
  location: 'Madurai, Tamil Nadu, India',
  email: 'sanitha27902@gmail.com',
  githubUrl: 'https://github.com/Anitha-gitz',
  linkedinUrl: 'https://www.linkedin.com/in/anitha-subburaj/',
  resumeFile: 'Anitha-Subburaj-Resume.pdf',
}

export const heroRoles = [
  'Full-Stack Developer.',
  'React.js & TypeScript Engineer.',
  'Laravel & MERN Builder.',
  'Web Team Lead.',
]

export const heroTechnologies = [
  'React.js',
  'TypeScript',
  'Node.js',
  'Laravel',
  'PHP',
  'MongoDB',
  'MySQL',
  'Tailwind CSS',
  'REST APIs',
]

export const heroStats = [
  { value: '01.5+', label: 'YEARS EXPERIENCE' },
  { value: '07+', label: 'CLIENT APPLICATIONS' },
  { value: '07', label: 'INDUSTRY SECTORS' },
]

export const aboutExpertise: ExpertiseItem[] = [
  {
    number: '01',
    title: 'Full-Stack Architecture',
    description:
      'Delivering end-to-end web applications from responsive UI components to server-side business logic in React.js, TypeScript, Node.js, PHP, and Laravel.',
    tag: 'FRONTEND TO BACKEND',
    iconName: 'code',
  },
  {
    number: '02',
    title: 'Business Domain Systems',
    description:
      'Translating real operational requirements into structured software across hospitality, financial, POS, ERP, e-commerce, and admin dashboard workflows.',
    tag: 'POS · ERP · FINTECH',
    iconName: 'panels',
  },
  {
    number: '03',
    title: 'Database Engineering',
    description:
      'Designing normalized relational schemas in MySQL and SQL Server plus flexible document models in MongoDB for reliable, maintainable data flows.',
    tag: 'MYSQL · MONGO · SQL SERVER',
    iconName: 'database',
  },
  {
    number: '04',
    title: 'AI-Assisted & API Workflows',
    description:
      'Integrating REST APIs and third-party services (including CIBIL & Gemini/Claude APIs) while leveraging AI-assisted engineering for code quality.',
    tag: 'REST · THIRD-PARTY · LLM',
    iconName: 'workflow',
  },
]

export const developmentProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Client Discovery & Scope',
    description: 'Analyze client workflows, user roles, edge cases, and data entities before writing code.',
  },
  {
    step: '02',
    title: 'UI & Frontend Design',
    description: 'Build responsive, accessible layouts using React, TypeScript, Tailwind CSS, or Bootstrap.',
  },
  {
    step: '03',
    title: 'API & Database Logic',
    description: 'Implement MVC controllers, REST endpoints, third-party APIs, validation, and tuned queries.',
  },
  {
    step: '04',
    title: 'Debug, SEO & Ship',
    description: 'Perform cross-browser debugging, code reviews, automated testing checks, and on-page SEO.',
  },
]

export const experienceList: ExperienceItem[] = [
  {
    status: 'PRODUCTION EXPERIENCE',
    role: 'Full-Stack Developer & Web Team Lead',
    company: '7Dreamz',
    period: 'June 2025 – October 2026',
    location: 'Madurai, Tamil Nadu',
    description:
      'End-to-end delivery of 7+ client web applications across PHP/Laravel and the MERN stack—balancing clean frontend craft, REST API engineering, relational & NoSQL data modeling, and reliable live support.',
    responsibilities: [
      'Application Delivery: Built and deployed 7+ client web applications using PHP, Laravel, MySQL, and MERN Stack with custom responsive UIs.',
      'Full-Stack Architecture: Engineered Laravel MVC modules, Blade templates, REST APIs, and third-party API integrations (including CIBIL verification).',
      'Team Coordination: Planned development tasks, mentored junior teammates, ran code reviews, and safeguarded frontend quality across releases.',
      'Performance & SEO: Improved load speed, cross-browser reliability, semantic HTML, meta tags, image optimization, and SEO-friendly URLs.',
      'AI-Assisted Workflow: Used ChatGPT, Claude, and DeepSeek to accelerate debugging, edge-case checks, and code quality reviews.',
    ],
    highlights: [
      { value: '07+', label: 'CLIENT APPLICATIONS' },
      { value: '07', label: 'BUSINESS SECTORS' },
      { value: '1.5+', label: 'YEARS PRODUCTION' },
    ],
    technologies: [
      'PHP',
      'Laravel (MVC)',
      'React.js',
      'TypeScript',
      'Node.js',
      'MySQL',
      'MongoDB',
      'REST APIs',
      'Bootstrap',
      'On-Page SEO',
    ],
  },
]

export const experienceSectors: SectorDeepDive[] = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'E-Commerce Sites',
    shortLabel: 'E-Commerce',
    domainFocus: 'Catalog, Cart, Order Lifecycle & Responsive Storefronts',
    explanation:
      'Engineered product-driven web platforms supporting structured category browsing, dynamic variant/attribute displays, shopping cart state, and admin-managed inventory. Focused on fast initial load, clear product hierarchy, and frictionless mobile checkout flows.',
    architecture: [
      'Normalized product, category, order, and customer tables with foreign-key integrity.',
      'Dynamic server/client rendering for filters, search queries, and instant cart updates.',
      'Role-separated admin interface for CRUD catalog updates and order status tracking.',
    ],
    problem:
      'Product listings slowed down and became difficult to browse on mobile devices when unoptimized queries fetched all product attributes at once, causing layout shifts across varying image sizes.',
    solution:
      'Restructured SQL queries with targeted column selection and pagination, enforced consistent responsive aspect-ratio card containers, and decoupled admin media management so updates reflected cleanly without breaking storefront grids.',
    stack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'pos',
    number: '02',
    title: 'POS Order Software',
    shortLabel: 'POS Order',
    domainFocus: 'High-Speed Order Entry, Billing & Kitchen/Store Workflows',
    explanation:
      'Developed centralized Point of Sale order management software built for rapid day-to-day billing and order tracking. Prioritized low-click data entry, accurate line-item calculations, real-time status handling, and clean receipt generation backed by transactional SQL storage.',
    architecture: [
      'Single-screen order entry interface connecting keyboard/click inputs directly to live line-item totals.',
      'Transactional PHP/MySQL backend separating order headers from order line items for auditability.',
      'Validated input handling to prevent duplicate submissions and mismatched totals.',
    ],
    problem:
      'Manual and laggy order entry risked mismatched totals, duplicate order rows during double clicks, and confusion between pending and completed orders during peak hours.',
    solution:
      'Implemented client- and server-side validation guards, disabled repeat submit triggers during processing, standardized MySQL foreign-key order-item schemas, and built clear status badges with instant order lookup.',
    stack: ['PHP', 'MySQL', 'SQL Queries', 'JavaScript', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    id: 'erp',
    number: '03',
    title: 'ERP Software',
    shortLabel: 'ERP Systems',
    domainFocus: 'Multi-Role Workflows, Records & Operational Dashboards',
    explanation:
      'Contributed to modular Enterprise Resource Planning workflows unifying business records, approvals, operational reporting, and staff access permissions. Focused on maintainability, clean relational modeling, and clear tabular UIs that handle dense business data gracefully.',
    architecture: [
      'Role-based access boundaries controlling view, create, edit, and approval actions.',
      'Structured CRUD modules following MVC separation between business logic, views, and queries.',
      'Responsive data tables with search, filtering, and export-friendly record formatting.',
    ],
    problem:
      'Dense operational forms and wide multi-column tables overwhelmed non-technical users and broke layout integrity on tablet and laptop viewports.',
    solution:
      'Grouped related fields into logical tabbed/sectioned cards, added inline validation messages with clear labels, and engineered horizontally scrollable table wrappers with sticky summary context for smooth usability across screens.',
    stack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'REST APIs', 'Bootstrap'],
  },
  {
    id: 'promotional',
    number: '04',
    title: 'Promotional Websites',
    shortLabel: 'Promotional',
    domainFocus: 'Brand Storytelling, On-Page SEO & Lead Conversion',
    explanation:
      'Built visually sharp, mobile-first business and brand promotional websites (such as Hitachi Paints) engineered for discoverability, fast load performance, and clear conversion paths—turning static company details into structured digital experiences.',
    architecture: [
      'Semantic HTML5 structure with proper heading hierarchy, meta descriptions, and Open Graph readiness.',
      'Clean SEO-friendly URLs, optimized image loading, and cross-browser responsive breakpoints.',
      'Admin-editable banners, product highlights, and inquiry capture forms.',
    ],
    problem:
      'Client websites struggled with poor mobile layout alignment, slow media rendering, and weak search-engine structure that made updating seasonal campaigns reliant on developers.',
    solution:
      'Rebuilt layouts with responsive CSS grids, implemented on-page SEO fundamentals (meta tags, semantic tags, clean URLs, compressed assets), and connected key sections to a simple backend CMS.',
    stack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'CSS3', 'JavaScript', 'On-Page SEO'],
  },
  {
    id: 'dashboards',
    number: '05',
    title: 'Admin Dashboards',
    shortLabel: 'Admin Dashboards',
    domainFocus: 'Content Management, Inquiry Tracking & Data Controls',
    explanation:
      'Engineered secure admin management panels enabling business owners to manage dynamic content, galleries, menus, product inventories, and contact inquiries independently without touching source code.',
    architecture: [
      'Authenticated admin routes protected with session validation and role guards.',
      'Modular CRUD controllers with flash feedback, confirmation prompts, and form validation.',
      'Centralized inquiry and metric overview panels for fast day-to-day monitoring.',
    ],
    problem:
      'Unvalidated form updates and inconsistent admin UI flows previously caused missing fields on live public pages and made tracking incoming leads time-consuming.',
    solution:
      'Added strict backend validation rules with clear inline error feedback, standardized reusable CRUD components, and organized inquiry tables with status indicators and timestamp sorting.',
    stack: ['PHP', 'Laravel', 'MySQL', 'MongoDB', 'Node.js', 'React.js', 'REST APIs'],
  },
  {
    id: 'financial',
    number: '06',
    title: 'Financial Sector Projects',
    shortLabel: 'Financial / Loans',
    domainFocus: 'Loan Workflows, Overdues, Receipts & CIBIL API',
    explanation:
      'Built core full-stack modules for Sri Makara Loan Management System handling customer loans, scheduled collections, overdue tracking, payment receipts, and third-party CIBIL score verification API integration.',
    architecture: [
      'Structured financial workflow lifecycle: application → verification → active loan → collection → overdue → receipt.',
      'Third-party REST API integration for automated CIBIL score checks during customer evaluation.',
      'Relational audit trail tracking every payment entry, due date, and receipt generation.',
    ],
    problem:
      'External CIBIL API responses could vary in latency or return unexpected error states, and overdue calculations required exact date and payment balance consistency.',
    solution:
      'Implemented defensive API request handling with timeout/error parsing and graceful fallback messaging, while enforcing server-side balance and date validation before committing receipts to MySQL.',
    stack: ['PHP', 'MySQL', 'REST APIs', 'Third-Party API Integration', 'JSON', 'JavaScript'],
  },
  {
    id: 'hospitality',
    number: '07',
    title: 'Hospitality Websites',
    shortLabel: 'Hospitality',
    domainFocus: 'Dynamic Menus, Galleries, Photography & CMS',
    explanation:
      'Delivered Sera’s Hospitality—a Laravel-based hospitality web platform combining rich visual presentation (menus, photography, galleries, contact details) with a dynamic backend CMS tailored for non-technical hospitality staff.',
    architecture: [
      'Laravel MVC + Blade architecture separating public showcase templates from admin CRUD routes.',
      'Dynamic database-backed menus, photography galleries, and contact sections.',
      'Mobile-optimized layout ensuring fast browsing for guests on phones.',
    ],
    problem:
      'Heavy hospitality photography slowed down page loads and staff needed a safe, simple way to refresh menu items and event galleries frequently.',
    solution:
      'Optimized image rendering and responsive grid sizing, structured clean gallery/menu database tables, and built an intuitive admin panel so teams could publish updates in minutes.',
    stack: ['PHP', 'Laravel', 'Blade', 'MySQL', 'JavaScript', 'CSS3', 'Bootstrap'],
  },
]

export const webDevPillars: WebDevPillar[] = [
  {
    number: '01',
    title: 'Frontend Designing & Craft',
    subtitle: 'PIXEL-CLEAN, RESPONSIVE & ACCESSIBLE',
    description:
      'I care deeply about how interfaces feel across every viewport—combining clean visual hierarchy, typography, smooth motion, and responsive CSS grids in React.js, TypeScript, Tailwind CSS, and Bootstrap.',
    points: [
      'Component-driven UI architecture with reusable layouts',
      'Cross-browser debugging & mobile-first responsiveness',
      'Semantic HTML5 & on-page SEO fundamentals',
    ],
    iconName: 'layout',
  },
  {
    number: '02',
    title: 'Debugging & Performance',
    subtitle: 'ROOT-CAUSE ANALYSIS & STABILITY',
    description:
      'Debugging is one of my strongest interests in web development. From tracing tricky CSS overflow and state bugs to inspecting REST payloads in DevTools and Postman, I focus on clean, permanent fixes.',
    points: [
      'Structured frontend & backend error tracing',
      'API payload validation & defensive edge-case handling',
      'AI-assisted debugging & code quality review workflows',
    ],
    iconName: 'bug',
  },
  {
    number: '03',
    title: 'Client Discussions & Analysis',
    subtitle: 'TRANSLATING IDEAS INTO SOFTWARE',
    description:
      'Beyond writing code, I have real experience joining client discussions, breaking down ambiguous business requirements, analyzing workflows, and proposing practical UI and database solutions.',
    points: [
      'Requirement gathering & feature scoping with stakeholders',
      'Turning operational pain points into clear modules',
      'Team coordination, task breakdown & developer mentoring',
    ],
    iconName: 'users',
  },
  {
    number: '04',
    title: 'Diverse Domain Exposure',
    subtitle: 'E-COMMERCE · POS · ERP · FINTECH',
    description:
      'My portfolio spans multiple real-world business sectors—giving me the adaptability to switch between Laravel MVC enterprise apps and modern MERN stack product experiences.',
    points: [
      'E-commerce catalogs, POS billing & ERP dashboards',
      'Loan management with CIBIL API verification',
      'Hospitality CMS & SEO-driven promotional websites',
    ],
    iconName: 'layers',
  },
]

export const educationList: EducationItem[] = [
  {
    number: '01',
    type: 'POSTGRADUATE',
    score: '86%',
    period: '2023 – 2025',
    title: 'Master of Computer Applications (MCA)',
    institution: 'Fatima College, Madurai',
    location: 'Madurai, Tamil Nadu',
    description:
      'Advanced postgraduate study in software architecture, web application engineering, database management systems, and enterprise application development.',
    highlights: [
      'Full-Stack Web Engineering',
      'Advanced DBMS',
      'Software Architecture',
      'Score: 86%',
    ],
  },
  {
    number: '02',
    type: 'UNDERGRADUATE',
    score: '83.3%',
    period: '2020 – 2023',
    title: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    institution: 'The Madura College, Madurai',
    location: 'Madurai, Tamil Nadu',
    description:
      'Strong core foundation in programming languages, object-oriented design, relational databases, web technologies, and computer networks.',
    highlights: [
      'Object-Oriented Programming',
      'Web Technologies',
      'SQL & Data Modeling',
      'Score: 83.3%',
    ],
  },
  {
    number: '03',
    type: 'HIGHER SECONDARY',
    score: '70.3%',
    period: '2013 – 2020',
    title: 'Higher Secondary Education',
    institution: 'K.A.C.A. Arunachalam Higher Secondary School, Madurai',
    location: 'Madurai, Tamil Nadu',
    description:
      'Completed secondary and higher secondary schooling with a strong analytical and computing foundation.',
    highlights: [
      'Analytical Foundations',
      'Computer Science Basics',
      'Score: 70.3%',
    ],
  },
]

export const certificatesList: CertificateItem[] = [
  {
    title: 'First Prize — Intercollege Debugging Competition (2025)',
    issuer: 'Intercollege Technical Competition',
    tag: '1ST PRIZE · 2025',
  },
  {
    title: 'Claude Code 101 - Online course at official academy.claude.com',
    issuer: 'Anthropic',
    tag: 'BADGE',
  },
  {
    title: 'Building with the Claude API - Online course at official academy.claude.com',
    issuer: 'Anthropic',
    tag: 'BADGE',
  },
  {
    title: 'MongoDB Course - Online course at official learn.mongodb.com',
    issuer: 'MongoDB',
    tag: 'DATABASE',
  },
  {
    title: 'TCS iON Career Edge – Young Professional through Online (2025)',
    issuer: 'TCS iON',
    tag: 'PROFESSIONAL',
  },
  {
    title: 'PG Internship – Web Development (React.js / MERN Stack)',
    issuer: 'Internship Certificate',
    tag: 'MERN',
  },
  {
    title: 'AICTE Student Learning Assessment Certificate (2025)',
    issuer: 'AICTE · High scores in Cloud, Graphics, DBMS & NLP',
    tag: 'ASSESSMENT',
  },
]

export const skillCategories = [
  'All',
  'Backend',
  'Frontend',
  'Database & APIs',
  'AI & Tools',
  'Engineering & Soft Skills',
] as const

export const skillGroups: SkillGroup[] = [
  {
    number: '01',
    category: 'Backend',
    title: 'Backend Development',
    levelLabel: 'CORE PRODUCTION',
    description: 'Server-side architecture, MVC routes, business logic, and backend APIs.',
    iconName: 'code',
    skills: ['PHP', 'Laravel (MVC)', 'Node.js', 'Express.js', 'ASP.NET / C#'],
  },
  {
    number: '02',
    category: 'Frontend',
    title: 'Frontend & Mobile UI',
    levelLabel: 'UI & INTERACTION',
    description: 'Responsive, component-driven interfaces across web and academic mobile apps.',
    iconName: 'layers',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3', 'React Native'],
  },
  {
    number: '03',
    category: 'Database & APIs',
    title: 'Databases & API Integration',
    levelLabel: 'DATA & CONNECTIVITY',
    description: 'Relational & NoSQL modeling, RESTful APIs, and third-party service integrations.',
    iconName: 'database',
    skills: ['MySQL', 'MongoDB', 'SQL Server', 'REST APIs', 'Third-Party API Integration'],
  },
  {
    number: '04',
    category: 'AI & Tools',
    title: 'AI-Assisted Dev & Tools',
    levelLabel: 'MODERN WORKFLOW',
    description: 'Leveraging LLMs, prompt engineering, and developer tools for faster, cleaner code.',
    iconName: 'sparkles',
    skills: ['Prompt Engineering', 'LLM & AI Agents', 'Claude', 'ChatGPT', 'DeepSeek', 'Google Gemini', 'Git', 'GitHub', 'VS Code'],
  },
  {
    number: '05',
    category: 'Engineering & Soft Skills',
    title: 'Software Engineering',
    levelLabel: 'DELIVERY & QUALITY',
    description: 'Structured software lifecycle practices, reviews, debugging, and production support.',
    iconName: 'wrench',
    skills: ['SDLC', 'MVC Architecture', 'Code Review', 'Debugging', 'Performance Optimization', 'Automated Testing', 'Production Support', 'On-Page SEO'],
  },
  {
    number: '06',
    category: 'Engineering & Soft Skills',
    title: 'Leadership & Soft Skills',
    levelLabel: 'TEAM & COLLABORATION',
    description: 'Leading web deliverables, mentoring teammates, and aligning with client goals.',
    iconName: 'users',
    skills: ['Leadership & Team Collaboration', 'Problem Solving', 'Creative Thinking', 'Adaptability', 'Quick Learning', 'Task Planning & Coordination'],
  },
]

export const skillDetails: Record<string, SkillDetail> = {
  PHP: {
    name: 'PHP',
    category: 'Backend Development',
    usage: '1.5+ Years · Production',
    summary: 'Core server-side language for client business applications, loan workflows, order management, and dynamic CMS backends.',
    relatedProjects: ["Sera's Hospitality", 'Hitachi Paints', 'Sri Makara / Loan Management'],
  },
  'Laravel (MVC)': {
    name: 'Laravel (MVC)',
    category: 'Backend Development',
    usage: '1.5+ Years · Core Stack',
    summary: 'Structured MVC architecture, Blade templating, Eloquent ORM, admin panel integration, and SEO-friendly routing.',
    relatedProjects: ["Sera's Hospitality", 'Hitachi Paints'],
  },
  'Node.js': {
    name: 'Node.js',
    category: 'Backend Development',
    usage: 'MERN Stack · Active',
    summary: 'Building scalable JavaScript backend services and RESTful APIs for web and mobile platforms.',
    relatedProjects: ['Oryn Studio', 'NextGen Fitness Hive'],
  },
  'Express.js': {
    name: 'Express.js',
    category: 'Backend Development',
    usage: 'MERN Stack · Active',
    summary: 'Route handling, middleware pipelines, validation, and JSON API architecture paired with React frontends.',
    relatedProjects: ['Oryn Studio', 'CAR Showroom'],
  },
  'ASP.NET / C#': {
    name: 'ASP.NET / C#',
    category: 'Backend Development',
    usage: 'PG Mini Project',
    summary: 'Used with cryptography and SQL Server to build encrypted file storage and trustee login in Secure Digital Vault.',
    relatedProjects: ['Secure Digital Vault'],
  },
  'React.js': {
    name: 'React.js',
    category: 'Frontend & Mobile UI',
    usage: 'Core Frontend · Active',
    summary: 'Reusable component architecture, hooks-driven state, interactive filters/accordions, and modern SPA experiences.',
    relatedProjects: ['Oryn Studio', 'CAR Showroom'],
  },
  TypeScript: {
    name: 'TypeScript',
    category: 'Frontend & Mobile UI',
    usage: 'Type-Safe UI',
    summary: 'Strict interfaces for component props, structured application data, and maintainable refactoring.',
    relatedProjects: ['Oryn Studio'],
  },
  JavaScript: {
    name: 'JavaScript',
    category: 'Frontend & Mobile UI',
    usage: '1.5+ Years · Production',
    summary: 'Interactive UI logic, async API requests, form validation, and dynamic client-side behaviors.',
    relatedProjects: ["Sera's Hospitality", 'POS Order Software', 'Hitachi Paints'],
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    category: 'Frontend & Mobile UI',
    usage: 'Modern Styling',
    summary: 'Utility-first responsive styling used in Oryn Studio and the NextGen Fitness Hive project.',
    relatedProjects: ['Oryn Studio', 'NextGen Fitness Hive'],
  },
  Bootstrap: {
    name: 'Bootstrap',
    category: 'Frontend & Mobile UI',
    usage: '1.5+ Years · Production',
    summary: 'Rapid responsive grids and business dashboard components for client portals and POS screens.',
    relatedProjects: ["Sera's Hospitality", 'POS Order Software', 'Hitachi Paints'],
  },
  HTML5: {
    name: 'HTML5',
    category: 'Frontend & Mobile UI',
    usage: '1.5+ Years · Production',
    summary: 'Semantic structure, accessible landmarks, and SEO-friendly markup across all web builds.',
    relatedProjects: ['POS Order Software', 'Hitachi Paints'],
  },
  CSS3: {
    name: 'CSS3',
    category: 'Frontend & Mobile UI',
    usage: '1.5+ Years · Production',
    summary: 'CSS Grid/Flexbox layouts, custom theme variables, smooth transitions, and mobile-first breakpoints.',
    relatedProjects: ["Sera's Hospitality", 'POS Order Software'],
  },
  'React Native': {
    name: 'React Native',
    category: 'Frontend & Mobile UI',
    usage: 'PG Internship Project',
    summary: 'Built cross-platform fitness mobile screens with Expo, connected to Node.js APIs and MongoDB.',
    relatedProjects: ['NextGen Fitness Hive'],
  },
  MySQL: {
    name: 'MySQL',
    category: 'Databases & APIs',
    usage: '1.5+ Years · Production',
    summary: 'Relational schema design, joins, foreign-key integrity, and CRUD operations for PHP/Laravel systems.',
    relatedProjects: ["Sera's Hospitality", 'POS Order Software', 'Hitachi Paints', 'Sri Makara / Loan Management'],
  },
  MongoDB: {
    name: 'MongoDB',
    category: 'Databases & APIs',
    usage: 'MERN Stack · Active',
    summary: 'Document modeling and MongoDB Atlas integration for flexible modern full-stack applications.',
    relatedProjects: ['Oryn Studio', 'NextGen Fitness Hive'],
  },
  'SQL Server': {
    name: 'SQL Server',
    category: 'Databases & APIs',
    usage: 'Academic Project',
    summary: 'Structured relational storage for encrypted file metadata and trustee access in Secure Digital Vault.',
    relatedProjects: ['Secure Digital Vault'],
  },
  'REST APIs': {
    name: 'REST APIs',
    category: 'Databases & APIs',
    usage: '1.5+ Years · Production',
    summary: 'Designing and consuming HTTP endpoints with clean JSON contracts, validation, and status handling.',
    relatedProjects: ['Oryn Studio', 'NextGen Fitness Hive', 'Sri Makara / Loan Management'],
  },
  'Third-Party API Integration': {
    name: 'Third-Party API Integration',
    category: 'Databases & APIs',
    usage: 'Production & Learning',
    summary: 'Integrated CIBIL score verification API in Sri Makara and Gemini/Claude AI APIs in personal projects.',
    relatedProjects: ['Sri Makara / Loan Management', 'Oryn Studio'],
  },
  'Prompt Engineering': {
    name: 'Prompt Engineering',
    category: 'AI & Tools',
    usage: 'Anthropic Certified',
    summary: 'Designing clear, structured prompts for debugging, architecture exploration, and AI-enabled features.',
    relatedProjects: ['Oryn Studio'],
  },
  'LLM & AI Agents': {
    name: 'LLM & AI Agents',
    category: 'AI & Tools',
    usage: 'Active Interest',
    summary: 'Exploring AI-enabled product workflows including planned Claude API customer assistant in Oryn Studio.',
    relatedProjects: ['Oryn Studio'],
  },
  Claude: {
    name: 'Claude',
    category: 'AI & Tools',
    usage: 'Daily Workflow · Badged',
    summary: 'Anthropic Claude Code 101 & Building with the Claude API badges; used for debugging and code reviews.',
    relatedProjects: ['Oryn Studio'],
  },
  ChatGPT: {
    name: 'ChatGPT',
    category: 'AI & Tools',
    usage: 'Daily Workflow',
    summary: 'AI-assisted problem-solving, documentation drafting, and code quality checks.',
    relatedProjects: [],
  },
  DeepSeek: {
    name: 'DeepSeek',
    category: 'AI & Tools',
    usage: 'Daily Workflow',
    summary: 'Used alongside Claude and ChatGPT for debugging and exploring algorithmic solutions.',
    relatedProjects: [],
  },
  'Google Gemini': {
    name: 'Google Gemini',
    category: 'AI & Tools',
    usage: 'Chatbot Project',
    summary: 'Integrated Gemini free API key to build a conversational chatbot interface learning project.',
    relatedProjects: [],
  },
  Git: {
    name: 'Git',
    category: 'AI & Tools',
    usage: 'Daily Workflow',
    summary: 'Branching, clean commit history, and safe collaboration across team codebases.',
    relatedProjects: ['Oryn Studio'],
  },
  GitHub: {
    name: 'GitHub',
    category: 'AI & Tools',
    usage: 'Daily Workflow',
    summary: 'Repository hosting, pull request reviews, and GitHub Pages deployment workflows.',
    relatedProjects: ['Oryn Studio'],
  },
  'VS Code': {
    name: 'VS Code',
    category: 'AI & Tools',
    usage: 'Primary IDE',
    summary: 'Configured for TypeScript, React, PHP/Laravel, linting, and fast debugging.',
    relatedProjects: [],
  },
  SDLC: {
    name: 'SDLC',
    category: 'Engineering & Soft Skills',
    usage: '1.5+ Years · Production',
    summary: 'Hands-on experience across requirement analysis, development, testing, deployment, and maintenance.',
    relatedProjects: ['Sri Makara / Loan Management', "Sera's Hospitality"],
  },
  'MVC Architecture': {
    name: 'MVC Architecture',
    category: 'Engineering & Soft Skills',
    usage: 'Core Architecture',
    summary: 'Clean separation of Models, Views, and Controllers in Laravel and structured web apps.',
    relatedProjects: ["Sera's Hospitality", 'Hitachi Paints'],
  },
  'Code Review': {
    name: 'Code Review',
    category: 'Engineering & Soft Skills',
    usage: 'Web Team Lead',
    summary: 'Reviewing teammates’ frontend code for responsiveness, maintainability, and UI consistency.',
    relatedProjects: [],
  },
  Debugging: {
    name: 'Debugging',
    category: 'Engineering & Soft Skills',
    usage: 'Core Strength',
    summary: 'Root-cause tracing across layout bugs, state updates, SQL queries, and API response errors.',
    relatedProjects: ['Sri Makara / Loan Management'],
  },
  'Performance Optimization': {
    name: 'Performance Optimization',
    category: 'Engineering & Soft Skills',
    usage: 'Production Focus',
    summary: 'Faster load times via lean SQL queries, image optimization, and clean CSS/JS delivery.',
    relatedProjects: ['Hitachi Paints', "Sera's Hospitality"],
  },
  'Automated Testing': {
    name: 'Automated Testing',
    category: 'Engineering & Soft Skills',
    usage: 'Engineering Practice',
    summary: 'Familiarity with structured test checks to safeguard business workflows before release.',
    relatedProjects: [],
  },
  'Production Support': {
    name: 'Production Support',
    category: 'Engineering & Soft Skills',
    usage: 'Client Delivery',
    summary: 'Resolving live client issues, verifying data consistency, and shipping safe hotfixes.',
    relatedProjects: ['POS Order Software', 'Sri Makara / Loan Management'],
  },
  'On-Page SEO': {
    name: 'On-Page SEO',
    category: 'Engineering & Soft Skills',
    usage: 'Production Focus',
    summary: 'Semantic HTML, meta tags, image optimization, and SEO-friendly URLs for discoverability.',
    relatedProjects: ['Hitachi Paints'],
  },
  'Leadership & Team Collaboration': {
    name: 'Leadership & Team Collaboration',
    category: 'Engineering & Soft Skills',
    usage: 'Web Team Lead',
    summary: 'Guiding developers, aligning tasks with client deadlines, and fostering collaborative reviews.',
    relatedProjects: [],
  },
  'Problem Solving': {
    name: 'Problem Solving',
    category: 'Engineering & Soft Skills',
    usage: 'Core Strength',
    summary: 'Breaking down complex client requirements into reliable, step-by-step technical solutions.',
    relatedProjects: ['Sri Makara / Loan Management'],
  },
  'Creative Thinking': {
    name: 'Creative Thinking',
    category: 'Engineering & Soft Skills',
    usage: 'UI & UX',
    summary: 'Designing thoughtful visual layouts and interactive elements tailored to brand identity.',
    relatedProjects: ['Oryn Studio'],
  },
  Adaptability: {
    name: 'Adaptability',
    category: 'Engineering & Soft Skills',
    usage: 'Cross-Stack',
    summary: 'Switching seamlessly between PHP/Laravel enterprise systems and React/TypeScript MERN apps.',
    relatedProjects: ['Oryn Studio', "Sera's Hospitality"],
  },
  'Quick Learning': {
    name: 'Quick Learning',
    category: 'Engineering & Soft Skills',
    usage: 'Continuous Growth',
    summary: 'Rapidly picking up new frameworks, AI tooling, and third-party APIs on live projects.',
    relatedProjects: [],
  },
  'Task Planning & Coordination': {
    name: 'Task Planning & Coordination',
    category: 'Engineering & Soft Skills',
    usage: 'Web Team Lead',
    summary: 'Organizing development tasks, tracking progress, and supporting on-time client delivery.',
    relatedProjects: [],
  },
}

export const projectFilters = ['All', 'Laravel & PHP', 'MERN & React'] as const

export const projects: ProjectItem[] = [
  {
    number: '01',
    name: "Sera's Hospitality",
    category: 'Hospitality Management',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Laravel Developer',
    status: 'Production',
    iconName: 'building',
    summary: 'Dynamic hospitality website with menu, gallery, photography, contact, and admin CMS.',
    overview:
      'A Laravel-based hospitality web platform developed to showcase brand ambiance, menus, and photography while enabling staff to manage content dynamically.',
    details:
      'Visitors can explore curated menus, galleries, hospitality information, and contact details. The admin module gives non-technical teams full control over live content updates.',
    contribution:
      'Developed Laravel MVC architecture, responsive UI components, Blade templates, MySQL connectivity, and complete frontend-to-backend admin integration.',
    highlights: ['Dynamic CMS & menus', 'Photography gallery', 'Responsive UI'],
    technologies: ['PHP', 'Laravel', 'Blade', 'MySQL', 'JavaScript', 'CSS3', 'Bootstrap'],
  },
  {
    number: '02',
    name: 'Sri Makara / Loan Management',
    category: 'Financial Sector · Loans',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack PHP Developer',
    status: 'Production',
    iconName: 'briefcase',
    summary: 'PHP/MySQL loan management system with CIBIL score verification API integration.',
    overview:
      'A comprehensive financial web application managing the complete lifecycle of loans, collections, overdue tracking, and customer payment receipts.',
    details:
      'Streamlines day-to-day lending operations by recording repayments, tracking overdue dates accurately, and verifying applicant creditworthiness through a third-party CIBIL API.',
    contribution:
      'Built core PHP/MySQL workflows for loan, collection, overdue, and receipt modules, and integrated the third-party CIBIL score verification API with error handling.',
    highlights: ['Loan & overdue workflows', 'CIBIL API integration', 'Receipt generation'],
    technologies: ['PHP', 'MySQL', 'REST APIs', 'Third-Party API', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    number: '03',
    name: 'POS Order Software',
    category: 'Point of Sale · Order Management',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Developer',
    status: 'Production',
    iconName: 'shopping',
    summary: 'Centralized PHP/MySQL application for fast customer order entry and processing.',
    overview:
      'A Point of Sale order management system built with PHP and MySQL, paired with a clean responsive interface for rapid daily billing workflows.',
    details:
      'Organizes order entry, line-item totals, and order history into a single reliable workflow connected directly to relational storage.',
    contribution:
      'Built PHP backend processing, MySQL order schemas, validation safeguards against duplicate submits, and responsive HTML/CSS/JS/Bootstrap interfaces.',
    highlights: ['Order processing', 'Relational integrity', 'Responsive UI'],
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
  {
    number: '04',
    name: 'Hitachi Paints',
    category: 'Promotional Business Website',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Laravel Developer',
    status: 'Production',
    iconName: 'paintbrush',
    summary: 'Dynamic Laravel business website with user-facing showcase and admin CMS.',
    overview:
      'A responsive, database-driven promotional website designed to present company offerings and product lines clearly while supporting easy backend content updates.',
    details:
      'Structured with semantic HTML and on-page SEO best practices to strengthen discoverability and deliver fast browsing across desktop and mobile.',
    contribution:
      'Implemented Laravel/PHP backend functionality, database-driven CMS features, responsive frontend layouts, and on-page SEO optimization.',
    highlights: ['Database-driven CMS', 'On-page SEO', 'Responsive layouts'],
    technologies: ['PHP', 'Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
  {
    number: '05',
    name: 'Oryn Studio',
    category: 'Personal Project · MERN & AI',
    stackGroup: 'MERN & React',
    year: '2026',
    role: 'Full-Stack Developer (Personal)',
    status: 'In Progress',
    iconName: 'monitor',
    summary: 'Modern interior design platform with MERN stack and planned Claude AI chatbot.',
    overview:
      'A minimalist, modern interior design portfolio platform built with React.js, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB Atlas.',
    details:
      'Designed with reusable components and scalable architecture. Includes planned integration of an AI-powered customer assistant using the Claude API for interior design guidance.',
    contribution:
      'Architecting the React + TypeScript + Tailwind frontend, planning REST endpoints with Node/Express/MongoDB Atlas, and designing the Claude API chatbot workflow.',
    highlights: ['MERN + TypeScript', 'Tailwind CSS UI', 'Claude API chatbot'],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Claude API'],
  },
]

export const academicProjects: AcademicProjectItem[] = [
  {
    number: '01',
    name: 'NextGen Fitness Hive',
    type: 'PG Internship Project',
    period: 'November 2024 – February 2025',
    featured: true,
    badge: 'FEATURED · MERN / MOBILE',
    summary:
      'Fitness mobile application helping users manage workout routines, track progress, monitor calories burned, and share achievements.',
    details:
      'Built cross-platform mobile screens using React Native (Expo) and Tailwind CSS, supported by custom Node.js backend APIs and MongoDB for reliable data management and synchronization.',
    highlights: ['Workout & calorie tracking', 'Progress & achievement sharing', 'Backend API sync'],
    technologies: ['React Native (Expo)', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    iconName: 'smartphone',
  },
  {
    number: '02',
    name: 'Secure Digital Vault',
    type: 'PG Mini Project · Internship',
    period: 'August 2024 – November 2024',
    featured: true,
    badge: 'FEATURED · SECURITY',
    summary:
      'Security-focused file storage app allowing users to upload and manage sensitive documents, images, and videos safely.',
    details:
      'Implements encrypted file storage, key-based decryption, trustee login access, date validation rules, and categorized file management backed by SQL Server.',
    highlights: ['Encrypted storage & key decryption', 'Trustee login & date validation', 'Categorized file vault'],
    technologies: ['ASP.NET', 'C#', 'Cryptography', 'SQL Server'],
    iconName: 'shield',
  },
  {
    number: '03',
    name: 'CAR Showroom — SEO & Filtration',
    type: 'Greenwills Tech Internship',
    period: 'November 2024 – February 2025',
    badge: 'MERN & SEO',
    summary:
      'Promotional car showcase platform with deep multi-criteria search/filtration, on-page SEO, and an admin management dashboard.',
    details:
      'Search and filter cars across categories, materials, types, and features. Built both frontend and backend along with an admin dashboard to view contact inquiries and add, update, or delete cars.',
    highlights: ['Multi-filter & search bar', 'Admin CRUD & inquiry panel', 'On-page SEO integration'],
    technologies: ['React.js','TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'On-Page SEO'],
    iconName: 'car',
  },
  {
    number: '04',
    name: 'Online Cake Shopping & Management',
    type: 'UG Internship Project',
    period: 'March 2023 – May 2023',
    summary:
      'Online cake ordering platform with customer browsing, order placement, and an admin product management module.',
    details:
      'Allows customers to explore cake varieties and place orders smoothly, paired with an admin panel for adding, updating, and deleting cake products.',
    highlights: ['Customer ordering flow', 'Admin product CRUD', 'SQL persistence'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
    iconName: 'cake',
  },
  {
    number: '05',
    name: 'Task Management System',
    type: 'PG Summer Internship Project',
    period: 'May 2024 – June 2024',
    summary:
      'Initial web-based task management platform built for an IT company to organize and track team tasks.',
    details:
      'Focused on foundational task organization workflows, web deployment, and cloud hosting concepts for team collaboration.',
    highlights: ['Task organization UI', 'Web development workflow', 'Cloud hosting'],
    technologies: ['Web Development', 'Cloud Hosting'],
    iconName: 'checksquare',
  },
]

export const learningProjects: LearningProjectItem[] = [
  {
    number: '01',
    name: 'Chatbot Application',
    tag: 'AI · API INTEGRATION',
    summary:
      'Text-based conversational web app using the Google Gemini free API key to explore chatbot workflows, prompt/input handling, and automated responses.',
    learnings: [
      'Chatbot interface development',
      'User input & automated response handling',
      'Conversational flow management',
      'Interactive frontend development',
    ],
    technologies: ['JavaScript', 'Google Gemini API', 'HTML5', 'CSS3'],
    iconName: 'bot',
  },
  {
    number: '02',
    name: 'Password Strength Checker',
    tag: 'VALIDATION · SECURITY',
    summary:
      'Real-time password evaluator checking length, uppercase/lowercase letters, numbers, and special characters with instant visual feedback.',
    learnings: [
      'JavaScript validation & conditional logic',
      'Password complexity evaluation',
      'Real-time feedback & dynamic UI updates',
      'Basic web security awareness',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    iconName: 'lock',
  },
  {
    number: '03',
    name: 'Web 2.0 E-Commerce Application',
    tag: 'INTERACTIVE WEB',
    summary:
      'User-centric online shopping prototype exploring dynamic content presentation, responsive layouts, and modern interactive web patterns.',
    learnings: [
      'Web 2.0 interactive web concepts',
      'Dynamic content presentation',
      'Frontend development & responsive UI',
      'User-centric design patterns',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    iconName: 'globe',
  },
]
