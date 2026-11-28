/**
 * Achievements data
 *
 * To add a new achievement:
 * 1. (Optional) Place a logo/image in /public/images/
 * 2. Add a new object below following the same structure.
 *
 * Fields:
 *   id    – unique slug (used as React key)
 *   title – achievement title
 *   org   – organising body / company
 *   year  – year (string), shown as a badge
 *   tag   – category badge label (e.g. 'Hackathon', 'Award')
 *   desc  – short description paragraph
 *   link  – (optional) external URL for more info
 *   icon  – (optional) icon key — 'star' | 'lightning' | 'trophy' | 'medal'
 *            Defaults to 'star' if omitted.
 */

const achievements = [
  {
    id: 'fixforward-hyrup',
    title: 'FixForward — HYRUP Hackathon Finalist',
    org: 'HYRUP',
    year: '2025',
    tag: 'Hackathon',
    desc: 'Selected as a finalist in the FixForward hackathon organized by HYRUP, competing with an innovative tech solution among teams from across the country.',
    icon: 'star',
  },
  {
    id: 'hackanova-psg',
    title: 'Hackanova Finalist',
    org: 'PSG College of Technology',
    year: '2025',
    tag: 'Hackathon',
    desc: 'Selected as a finalist in Hackanova, a prestigious national-level hackathon hosted by PSG Tech, competing among hundreds of teams with an innovative tech solution.',
    icon: 'star',
  },
  {
    id: 'astronova-cit',
    title: 'Astronova Participant',
    org: 'Coimbatore Institute of Technology',
    year: '2024',
    tag: 'Technical Event',
    desc: 'Participated in Astronova, a competitive technical event at CIT, showcasing problem-solving skills and technical expertise in a high-pressure environment.',
    icon: 'lightning',
  },
]

export default achievements
