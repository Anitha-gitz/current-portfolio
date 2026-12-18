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

export interface SkillGroup {
  number: string
  category: 'Backend' | 'Frontend' | 'Database & APIs' | 'Tools & Domain'
  title: string
  levelLabel: string
  description: string
  iconName: 'code' | 'layers' | 'database' | 'workflow' | 'wrench' | 'laptop'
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

export const profileMeta = {
  brand: 'Anitha',
  fullName: 'Anitha Subburaj',
  roleSummary: 'Full Stack Developer',
  experienceYears: '1.5+',
  availability: 'Immediate Joiner',
  location: 'Madurai, Tamil Nadu, India',
  email: 'anitha.subburaj@example.com',
  githubUrl: 'https://github.com/Anitha-gitz',
  linkedinUrl: 'https://www.linkedin.com/in/anitha-subburaj/',
  resumeFile: 'Anitha-Subburaj-Resume.pdf',
}

export const heroRoles = [
  'Full Stack Developer.',
  'Laravel & PHP Engineer.',
  'MERN Stack Developer.',
  'Web Application Builder.',
]

export const heroTechnologies = [
  'React.js',
  'Laravel',
  'PHP',
  'Node.js',
  'MongoDB',
  'MySQL',
  'TypeScript',
  'REST APIs',
]

export const heroStats = [
  { value: '01.5+', label: 'YEARS EXPERIENCE' },
  { value: '07+', label: 'CLIENT APPLICATIONS' },
  { value: '04', label: 'INDUSTRY DOMAINS' },
]

export const aboutExpertise: ExpertiseItem[] = [
  {
    number: '01',
    title: 'Full Stack Architecture',
    description:
      'Delivering end-to-end web applications from responsive UI components to server-side business logic in React, Node.js, PHP, and Laravel.',
    tag: 'FRONTEND TO BACKEND',
    iconName: 'code',
  },
  {
    number: '02',
    title: 'Business Domain Systems',
    description:
      'Translating real operational requirements into structured software across hospitality, financial, POS, and ERP workflows.',
    tag: 'HOSPITALITY · POS · ERP',
    iconName: 'panels',
  },
  {
    number: '03',
    title: 'Database Engineering',
    description:
      'Designing normalized relational schemas in MySQL and flexible document models in MongoDB for reliable, maintainable data flows.',
    tag: 'MYSQL & MONGODB',
    iconName: 'database',
  },
  {
    number: '04',
    title: 'API & Admin Integration',
    description:
      'Building and integrating REST APIs, authentication flows, and dynamic CMS/admin panels that connect user interfaces with live data.',
    tag: 'RESTFUL WORKFLOWS',
    iconName: 'workflow',
  },
]

export const developmentProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover & Scope',
    description: 'Break down client workflows, user roles, and data entities before writing code.',
  },
  {
    step: '02',
    title: 'UI & Frontend',
    description: 'Build responsive, accessible layouts with reusable components and clean state.',
  },
  {
    step: '03',
    title: 'API & Database',
    description: 'Implement MVC controllers, REST endpoints, validation, and optimized queries.',
  },
  {
    step: '04',
    title: 'Review & Ship',
    description: 'Conduct frontend quality checks, performance tuning, and on-page SEO readiness.',
  },
]

export const experienceList: ExperienceItem[] = [
  {
    status: 'CURRENT ROLE',
    role: 'Full-Stack Developer & Web Team Lead',
    company: '7Dreamz',
    period: 'June 2025 – October 2026',
    location: 'Madurai, Tamil Nadu',
    description:
      'Leading and contributing to end-to-end delivery of client web applications and business software solutions—bridging frontend implementation, backend architecture, relational/NoSQL database design, and team execution.',
    responsibilities: [
      'Architect, develop, and maintain responsive web applications using PHP, Laravel, JavaScript, React.js, and modern CSS frameworks.',
      'Engineer core backend modules, authentication workflows, MySQL/MongoDB operations, and REST API integrations.',
      'Deliver production software tailored to hospitality, financial, Point of Sale (POS), and ERP business sectors.',
      'Coordinate sprint tasks, mentor junior developers, and review frontend code quality and cross-device responsiveness.',
      'Optimize page load speed, mobile usability, semantic markup, and on-page SEO across client websites.',
    ],
    highlights: [
      { value: '07+', label: 'CLIENT APPLICATIONS' },
      { value: '04', label: 'BUSINESS SECTORS' },
      { value: '1.5+', label: 'YEARS PRODUCTION' },
    ],
    technologies: [
      'PHP',
      'Laravel',
      'React.js',
      'Node.js',
      'MySQL',
      'MongoDB',
      'REST APIs',
      'Bootstrap',
    ],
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

export const skillCategories = [
  'All',
  'Backend',
  'Frontend',
  'Database & APIs',
  'Tools & Domain',
] as const

export const skillGroups: SkillGroup[] = [
  {
    number: '01',
    category: 'Backend',
    title: 'Backend Development',
    levelLabel: 'CORE PRODUCTION',
    description: 'Building server-side architecture, MVC routes, and business workflows.',
    iconName: 'code',
    skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Java'],
  },
  {
    number: '02',
    category: 'Frontend',
    title: 'Frontend Development',
    levelLabel: 'UI & INTERACTION',
    description: 'Creating responsive, accessible, and component-driven interfaces.',
    iconName: 'layers',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    number: '03',
    category: 'Database & APIs',
    title: 'Database Management',
    levelLabel: 'DATA MODELING',
    description: 'Structuring relational and document data for dependable applications.',
    iconName: 'database',
    skills: ['MySQL', 'MongoDB', 'Database Design', 'SQL Queries'],
  },
  {
    number: '04',
    category: 'Database & APIs',
    title: 'API & Integration',
    levelLabel: 'CONNECTIVITY',
    description: 'Connecting client interfaces with secure endpoints and external services.',
    iconName: 'workflow',
    skills: ['REST APIs', 'API Integration', 'JSON', 'Authentication'],
  },
  {
    number: '05',
    category: 'Tools & Domain',
    title: 'Tools & Workflow',
    levelLabel: 'DELIVERY STACK',
    description: 'Version control, debugging, API verification, and collaborative delivery.',
    iconName: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'AI-Assisted Development'],
  },
  {
    number: '06',
    category: 'Tools & Domain',
    title: 'Software & Domains',
    levelLabel: 'BUSINESS SYSTEMS',
    description: 'Practical domain knowledge across commercial software platforms.',
    iconName: 'laptop',
    skills: ['ERP Systems', 'POS', 'E-commerce Platforms', 'Dynamic Websites'],
  },
]

export const skillDetails: Record<string, SkillDetail> = {
  PHP: {
    name: 'PHP',
    category: 'Backend Development',
    usage: '1.5+ Years · Production',
    summary:
      'Server-side scripting for business applications, form processing, session flows, and custom order-management backends.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software', 'Hitachi Paints', 'Sri Makara'],
  },
  Laravel: {
    name: 'Laravel',
    category: 'Backend Development',
    usage: '1.5+ Years · Core Stack',
    summary:
      'MVC architecture, Blade templating, Eloquent ORM, admin panel integration, and structured database-backed web systems.',
    relatedProjects: ['Sera Hospitality', 'Hitachi Paints', 'Sri Makara'],
  },
  'Node.js': {
    name: 'Node.js',
    category: 'Backend Development',
    usage: 'MERN Stack · Active',
    summary:
      'Building asynchronous JavaScript runtime services and scalable backend APIs for modern web platforms.',
    relatedProjects: ['Oryn Studio'],
  },
  'Express.js': {
    name: 'Express.js',
    category: 'Backend Development',
    usage: 'MERN Stack · Active',
    summary:
      'Structuring RESTful route handlers, middleware pipelines, and JSON APIs paired with React frontends.',
    relatedProjects: ['Oryn Studio'],
  },
  Java: {
    name: 'Java',
    category: 'Backend Development',
    usage: 'OOP Foundations',
    summary:
      'Strong object-oriented programming principles, data structures, and clean modular logic.',
    relatedProjects: [],
  },
  'React.js': {
    name: 'React.js',
    category: 'Frontend Development',
    usage: 'Core Frontend · Active',
    summary:
      'Reusable component architecture, hooks-driven state management, interactive accordions/filters, and responsive SPA UX.',
    relatedProjects: ['Oryn Studio'],
  },
  TypeScript: {
    name: 'TypeScript',
    category: 'Frontend Development',
    usage: 'Type-Safe UI',
    summary:
      'Strict interfaces for component props, structured portfolio/project data models, and safer frontend refactoring.',
    relatedProjects: ['Oryn Studio'],
  },
  JavaScript: {
    name: 'JavaScript',
    category: 'Frontend Development',
    usage: '1.5+ Years · Production',
    summary:
      'Interactive DOM behaviors, async API requests, client-side validation, and dynamic UI enhancements across projects.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software', 'Hitachi Paints', 'Sri Makara'],
  },
  HTML5: {
    name: 'HTML5',
    category: 'Frontend Development',
    usage: '1.5+ Years · Production',
    summary:
      'Semantic document structure, accessible landmark elements, and on-page SEO friendly markup.',
    relatedProjects: ['POS Order Software', 'Hitachi Paints', 'Sri Makara'],
  },
  CSS3: {
    name: 'CSS3',
    category: 'Frontend Development',
    usage: '1.5+ Years · Production',
    summary:
      'CSS Grid/Flexbox layouts, custom design tokens, smooth transitions, and mobile-first responsive media queries.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software', 'Hitachi Paints', 'Sri Makara'],
  },
  Bootstrap: {
    name: 'Bootstrap',
    category: 'Frontend Development',
    usage: '1.5+ Years · Production',
    summary:
      'Rapid responsive grid layouts and business interface components for client and POS dashboards.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software', 'Hitachi Paints'],
  },
  MySQL: {
    name: 'MySQL',
    category: 'Database Management',
    usage: '1.5+ Years · Production',
    summary:
      'Relational table design, foreign-key relationships, CRUD queries, and reliable data persistence for PHP/Laravel apps.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software', 'Hitachi Paints', 'Sri Makara'],
  },
  MongoDB: {
    name: 'MongoDB',
    category: 'Database Management',
    usage: 'MERN Stack · Active',
    summary:
      'Document-oriented schema modeling for flexible portfolio, catalog, and full-stack JavaScript applications.',
    relatedProjects: ['Oryn Studio'],
  },
  'Database Design': {
    name: 'Database Design',
    category: 'Database Management',
    usage: 'Architecture',
    summary:
      'Translating business workflows into normalized schemas, clear entity relationships, and maintainable indexes.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software'],
  },
  'SQL Queries': {
    name: 'SQL Queries',
    category: 'Database Management',
    usage: '1.5+ Years · Production',
    summary:
      'Writing structured joins, filtering, reporting queries, and transactional operations for business applications.',
    relatedProjects: ['POS Order Software', 'Sera Hospitality'],
  },
  'REST APIs': {
    name: 'REST APIs',
    category: 'API & Integration',
    usage: '1.5+ Years · Production',
    summary:
      'Designing and consuming clean HTTP endpoints with structured JSON payloads, status handling, and validation.',
    relatedProjects: ['Sera Hospitality', 'Oryn Studio'],
  },
  'API Integration': {
    name: 'API Integration',
    category: 'API & Integration',
    usage: '1.5+ Years · Production',
    summary:
      'Connecting frontend interfaces with backend services, admin data feeds, and third-party business tools.',
    relatedProjects: ['Sera Hospitality', 'Hitachi Paints'],
  },
  JSON: {
    name: 'JSON',
    category: 'API & Integration',
    usage: 'Daily Workflow',
    summary:
      'Data serialization, API contract structuring, and frontend-backend payload validation.',
    relatedProjects: ['Oryn Studio'],
  },
  Authentication: {
    name: 'Authentication',
    category: 'API & Integration',
    usage: 'Security & Access',
    summary:
      'Session and role-based access patterns protecting admin panels and business workflow routes.',
    relatedProjects: ['Sera Hospitality', 'POS Order Software'],
  },
  Git: {
    name: 'Git',
    category: 'Tools & Workflow',
    usage: 'Daily Workflow',
    summary:
      'Branching workflows, clean commit history, and collaborative code integration across team projects.',
    relatedProjects: ['Oryn Studio', 'Sera Hospitality'],
  },
  GitHub: {
    name: 'GitHub',
    category: 'Tools & Workflow',
    usage: 'Daily Workflow',
    summary:
      'Repository management, pull-request reviews, and team coordination.',
    relatedProjects: ['Oryn Studio'],
  },
  'VS Code': {
    name: 'VS Code',
    category: 'Tools & Workflow',
    usage: 'Primary IDE',
    summary:
      'TypeScript/PHP/Laravel development environment configured with linting and formatting.',
    relatedProjects: [],
  },
  Postman: {
    name: 'Postman',
    category: 'Tools & Workflow',
    usage: 'API Verification',
    summary:
      'Testing REST endpoints, payload schemas, auth headers, and error responses before frontend wiring.',
    relatedProjects: ['Oryn Studio', 'Sera Hospitality'],
  },
  'AI-Assisted Development': {
    name: 'AI-Assisted Development',
    category: 'Tools & Workflow',
    usage: 'Productivity',
    summary:
      'Accelerating boilerplate scaffolding, refactoring, edge-case checks, and documentation reviews responsibly.',
    relatedProjects: ['Oryn Studio'],
  },
  'ERP Systems': {
    name: 'ERP Systems',
    category: 'Software & Domains',
    usage: 'Domain Experience',
    summary:
      'Supporting enterprise modules for structured operations, record management, and multi-role workflows.',
    relatedProjects: ['Sri Makara'],
  },
  POS: {
    name: 'POS',
    category: 'Software & Domains',
    usage: 'Domain Experience',
    summary:
      'Building centralized Point of Sale order-entry and processing screens backed by MySQL.',
    relatedProjects: ['POS Order Software'],
  },
  'E-commerce Platforms': {
    name: 'E-commerce Platforms',
    category: 'Software & Domains',
    usage: 'Domain Experience',
    summary:
      'Product showcases, structured catalogs, and responsive customer journeys.',
    relatedProjects: ['Hitachi Paints'],
  },
  'Dynamic Websites': {
    name: 'Dynamic Websites',
    category: 'Software & Domains',
    usage: 'Core Delivery',
    summary:
      'Admin-driven content management so business teams can update pages, galleries, and menus effortlessly.',
    relatedProjects: ['Sera Hospitality', 'Hitachi Paints'],
  },
}

export const projectFilters = ['All', 'Laravel & PHP', 'MERN & React'] as const

export const projects: ProjectItem[] = [
  {
    number: '01',
    name: 'Sera Hospitality',
    category: 'Hospitality Management',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Developer',
    status: 'Production',
    iconName: 'building',
    summary: 'A dynamic hospitality website with content management and admin integration.',
    overview:
      'A hospitality-focused web application developed to establish a professional online presence and make essential business information accessible to customers.',
    details:
      'The platform allows visitors to explore menus, galleries, hospitality information, and contact details. Its administration functionality supports managing website content dynamically without code changes.',
    contribution:
      'Worked on Laravel application development, responsive frontend implementation, backend functionality, MySQL database connectivity, and integration of dynamic content with the admin panel.',
    highlights: [
      'Dynamic content management',
      'Responsive website',
      'Admin integration',
    ],
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'Blade',
      'JavaScript',
      'CSS',
      'Bootstrap',
    ],
  },
  {
    number: '02',
    name: 'POS Order Software',
    category: 'Point of Sale · Order Management',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Developer',
    status: 'Production',
    iconName: 'shopping',
    summary: 'A PHP-based application developed for managing and processing customer orders.',
    overview:
      'A Point of Sale order management application developed using PHP and MySQL, supported by a responsive frontend built with standard web technologies.',
    details:
      'The application provides a centralized interface for handling order-related activities. It organizes order entry, connects user interactions with stored data, and supports day-to-day business order-processing workflows.',
    contribution:
      'Developed the application using PHP for backend processing and MySQL for database operations. Built the user interface using HTML5, CSS3, JavaScript, and Bootstrap, connecting frontend interactions with backend functionality.',
    highlights: [
      'Order management',
      'Database connectivity',
      'Responsive interface',
    ],
    technologies: [
      'PHP',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
    ],
  },
  {
    number: '03',
    name: 'Hitachi Paints',
    category: 'Business Website',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Developer',
    status: 'Production',
    iconName: 'paintbrush',
    summary: 'A business website designed to present company and product information.',
    overview:
      'A business-oriented web project developed to provide a structured digital presence and present company and product information through a responsive website.',
    details:
      'The website helps visitors navigate business information and explore product sections clearly. Its responsive layout supports seamless accessibility across desktop and mobile devices.',
    contribution:
      'Contributed to Laravel/PHP implementation, frontend development, database-backed functionality, and responsive page layouts with on-page SEO attention.',
    highlights: [
      'Business information presentation',
      'Responsive pages',
      'Backend integration',
    ],
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap',
    ],
  },
  {
    number: '04',
    name: 'Sri Makara',
    category: 'Client Web Application',
    stackGroup: 'Laravel & PHP',
    year: '2025',
    role: 'Full-Stack Developer',
    status: 'Production',
    iconName: 'briefcase',
    summary: 'A client-focused web application developed around business requirements.',
    overview:
      'A client-oriented development project focused on delivering a structured digital experience tailored to organizational workflows.',
    details:
      'The application provides a web-based interface for presenting and accessing business information, with an emphasis on usability and maintainable website functionality.',
    contribution:
      'Contributed to frontend implementation, backend development, and database-related integration aligned with client business requirements.',
    highlights: [
      'Client-specific development',
      'Frontend implementation',
      'Backend functionality',
    ],
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
  {
    number: '05',
    name: 'Oryn Studio',
    category: 'Personal Project · MERN',
    stackGroup: 'MERN & React',
    year: '2026',
    role: 'Creator & Full-Stack Builder',
    status: 'In Progress',
    iconName: 'monitor',
    summary: 'A modern interior design portfolio platform being developed with the MERN stack.',
    overview:
      'A personal project focused on developing a modern portfolio platform with reusable components and a scalable application structure.',
    details:
      'The platform is intended to showcase interior design services and project information through a structured digital experience. It is being developed with a React + TypeScript frontend and a Node.js, Express, and MongoDB backend.',
    contribution:
      'Architecting and developing the frontend using React and TypeScript while building out the REST API architecture and MongoDB integration.',
    highlights: [
      'Reusable components',
      'MERN architecture',
      'Modern UI development',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
]
