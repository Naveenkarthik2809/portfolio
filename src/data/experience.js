/**
 * Experience / Internships data
 *
 * To add a new experience entry:
 * 1. Add a new object below following the same structure.
 *
 * Fields:
 *   id              – unique slug (React key)
 *   company         – company / organisation name
 *   role            – your job title
 *   period          – display string, e.g. 'Jan 2026 – Apr 2026'
 *   location        – (optional) city or 'Remote'
 *   desc            – paragraph description of your work
 *   skillsAcquired  – array of skill tag strings
 */

const experience = [
  {
    id: 'msquare-2026',
    company: 'Msquare Technologies INS',
    role: 'AI Data Pipeline Intern',
    period: 'Jan 2026 – Apr 2026',
    location: 'Chennai, India',
    desc: 'Contributed to the development of an enterprise AI-powered no-code data pipeline platform by implementing new features, enhancing existing functionalities, debugging production issues, and improving workflow execution. Worked across frontend and backend modules, integrated REST APIs, optimized database interactions, and collaborated using Git-based development workflows in an agile environment.',
    skillsAcquired: [
      'ETL Pipelines',
      'Data Transformation',
      'Data Migration',
      'Pipeline Debugging',
      'FastAPI',
      'REST API Development',
      'API Integration',
      'Git',
      'GitHub',
      'Docker',
      'PostgreSQL',
      'SQL',
      'Snowflake',
    ],
  },
  {
    id: 'aptitudeguru-2025',
    company: 'AptitudeGuru Hem',
    role: 'Full Stack Developer Intern',
    period: 'Jun 2025 – Aug 2025',
    location: 'Remote',
    desc: 'Developed a full-stack fitness tracking web application with secure authentication and personalized dashboards. Built a RESTful backend using Express.js and MongoDB with JWT authentication and bcrypt encryption. Created a responsive React frontend with Vite, React Router, and Axios. Features include user registration/login, real-time fitness statistics, and profile management following MVC architecture.',
    skillsAcquired: [
      'ReactJS (Vite)',
      'React Router',
      'Axios',
      'Responsive UI Development',
      'Node.js',
      'Express.js',
      'REST APIs',
      'MVC Architecture',
      'JWT',
      'MongoDB',
    ],
  },
]

export default experience
