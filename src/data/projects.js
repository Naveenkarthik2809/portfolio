/**
 * Projects data
 *
 * To add a new project:
 * 1. (Optional) Add a preview image to /public/images/
 * 2. Add a new object below following the same structure.
 *
 * Fields:
 *   id       – unique slug (React key)
 *   title    – project name
 *   subtitle – one-line descriptor shown in monospace below the title
 *   desc     – paragraph description
 *   tech     – array of technology/stack tags
 *   github   – GitHub URL (string) or null if private
 *   live     – (optional) live demo URL or null
 *   featured – boolean; featured badge is shown when true
 *   image    – (optional) path relative to /public for a preview image
 */

const projects = [
  {
    id: 'plantshield-ai',
    title: 'PlantShield AI',
    subtitle: 'Plant Disease Detection & Renewable Energy Forecasting',
    desc: 'An AI-powered platform that detects plant diseases from leaf images using deep learning (CNN/TensorFlow). Combined with an ML-based renewable energy forecasting system for solar and wind plants, integrating Groq-powered LLM insights, real-time weather data, JWT authentication, and automated schedule optimization for grid compliance.',
    tech: ['Python', 'Flask', 'scikit-learn', 'Groq API', 'React', 'Tailwind CSS', 'SQLite', 'JWT'],
    github: 'https://github.com/Naveenkarthik2809/plantshieldAI',
    live: null,
    featured: true,
  },
  {
    id: 'ai-learning-companion',
    title: 'Adaptive AI Learning Companion',
    subtitle: 'Personalized AI Learning Assistant',
    desc: 'A personalized AI learning assistant built with React.js, TypeScript, and WebAssembly. Leverages RunAnywhere SDK and WebGPU for client-side AI inference, delivering adaptive learning experiences with zero server dependency.',
    tech: ['React.js', 'TypeScript', 'WebAssembly', 'WebGPU', 'Web Workers', 'Vercel'],
    github: 'https://github.com/Naveenkarthik2809/AI-Learning-Assistant',
    live: null,
    featured: true,
  },
  {
    id: 'securevote',
    title: 'SecureVote',
    subtitle: 'Digital Voting Platform',
    desc: 'A secure full-stack digital voting system with JWT-based authentication and role-based access control (Admin, Officer, Voter). Implemented Spring Boot REST APIs for election management, candidate registration, secure vote casting, and real-time result publishing.',
    tech: ['Spring Boot', 'React', 'JWT', 'REST APIs', 'MongoDB'],
    github: 'https://github.com/Naveenkarthik2809',
    live: null,
    featured: false,
  },
  {
    id: 'fitness-tracker',
    title: 'Fitness Tracking App',
    subtitle: 'Full Stack Health & Wellness App',
    desc: 'A full-stack fitness tracking web application with secure authentication and personalized dashboards. Built with Express.js, MongoDB, JWT, and bcrypt. Features user registration/login, real-time fitness statistics, and profile management following MVC architecture.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Axios'],
    github: 'https://github.com/Naveenkarthik2809',
    live: null,
    featured: false,
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Website',
    subtitle: 'Full Stack Shopping Platform',
    desc: 'A full-stack e-commerce platform with responsive UI design, secure user authentication, product catalog management, shopping cart functionality, and streamlined order processing workflow ensuring smooth navigation and optimized front-end performance.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Naveenkarthik2809',
    live: null,
    featured: false,
  },
]

export default projects
