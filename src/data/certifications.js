/**
 * Certifications data
 *
 * To add a new certificate:
 * 1. Place the certificate image (PNG/JPG) in /public/images/
 * 2. Place the downloadable file (PDF or image) in /public/images/
 * 3. Add a new object below following the same structure.
 *
 * Fields:
 *   id          – unique slug (used as React key)
 *   title       – certificate name shown on the card
 *   issuer      – issuing organisation
 *   year        – year obtained (string)
 *   category    – badge label shown on the card
 *   image       – path relative to /public  (displayed in card & modal)
 *   download    – path relative to /public  (file downloaded when user clicks Download)
 *   desc        – short description shown inside the modal
 */

const certifications = [
  {
    id: 'nptel-org-behaviour',
    title: 'Organizational Behaviour',
    issuer: 'NPTEL',
    year: '2024',
    category: 'Management',
    image: '/images/NPTEL_Organizational_behaviour.png',
    download: '/images/NPTEL_Organizational_behaviour.png',
    desc: 'NPTEL certified course on Organizational Behaviour covering motivation, leadership, team dynamics, and organisational culture.',
  },
  {
    id: 'iit-bombay-c',
    title: 'C Language Training',
    issuer: 'IIT Bombay (NPTEL)',
    year: '2023',
    category: 'Programming',
    image: '/images/IIT_Bombay_C_language.png',
    download: '/images/IIT_Bombay_C_language.png',
    desc: 'Structured C programming, memory management, pointers, and systems-level programming concepts — certified by IIT Bombay.',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2024',
    category: 'Cloud',
    image: '/images/AWS_Cloud_Practitioner.png',
    download: '/images/AWS_Cloud_Practitioner.png',
    desc: 'Foundational AWS certification covering core cloud concepts, services, security, architecture, pricing, and support.',
  },
  {
    id: 'aws-clf-c02',
    title: 'AWS CLF-C02 Badge',
    issuer: 'Amazon Web Services',
    year: '2024',
    category: 'Cloud',
    image: '/images/AWS_CLF-C02.png',
    download: '/images/AWS_CLF-C02.png',
    desc: 'Official AWS Certified Cloud Practitioner (CLF-C02) digital badge demonstrating verified cloud fluency.',
  },
  {
    id: 'hackerrank-sql-intermediate',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    year: '2024',
    category: 'Database',
    image: '/images/Hackerrank_SQL_intermediate.png',
    download: '/images/Hackerrank_SQL_intermediate.png',
    desc: 'Relational database design, complex queries, joins, aggregations, subqueries, and query optimization.',
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    year: '2023',
    category: 'Database',
    image: '/images/Hackerrank_SQL_Basic.png',
    download: '/images/Hackerrank_SQL_Basic.png',
    desc: 'Core SQL querying skills — SELECT statements, filtering, sorting, and basic joins.',
  },
  {
    id: 'java-oracle',
    title: 'Java Programming',
    issuer: 'Oracle',
    year: '2023',
    category: 'Programming',
    image: '/images/Java_oracle_badge.png',
    download: '/images/Java_oracle_badge.png',
    desc: 'Core Java fundamentals, OOP principles, exception handling, and collections framework — certified by Oracle.',
  },
  {
    id: 'scalar-system-design',
    title: 'System Design',
    issuer: 'Scalar',
    year: '2024',
    category: 'Architecture',
    image: '/images/Scalar_system_design.png',
    download: '/images/Scalar_system_design.png',
    desc: 'Comprehensive system design course covering scalability, load balancing, caching, databases, and distributed systems.',
  },
  {
    id: 'udemy-dsa',
    title: 'Data Structures & Algorithms',
    issuer: 'Udemy',
    year: '2023',
    category: 'DSA',
    image: '/images/udemy_Data_structures.png',
    download: '/images/udemy_Data_structures.png',
    desc: 'Comprehensive DSA course covering arrays, linked lists, trees, graphs, dynamic programming, and complexity analysis.',
  },
]

export default certifications
