/**
 * Skills data
 *
 * To add a new skill:
 * 1. Find the appropriate category object below.
 * 2. Add the skill string to its `skills` array.
 *
 * To add a new category:
 * 1. Add a new object with `category` and `skills` fields.
 *
 * Fields (per group):
 *   category – display label for the card header
 *   skills   – array of skill name strings
 */

const skillGroups = [
  {
    category: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Technologies / Frameworks',
    skills: ['FastAPI', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'Tailwind CSS'],
  },
  {
    category: 'Database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'Snowflake', 'SQLite'],
  },
  {
    category: 'Tools & DevOps',
    skills: ['GitHub', 'Docker', 'AWS', 'Git', 'Vercel', 'Vite'],
  },
  {
    category: 'Core Concepts',
    skills: ['DSA', 'OOP', 'DBMS', 'ETL Pipelines', 'REST APIs', 'MVC Architecture', 'System Design'],
  },
]

export default skillGroups
