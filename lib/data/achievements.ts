export interface Achievement {
  id: string
  title: string
  description: string
  category: 'academic' | 'hackathon' | 'certification' | 'competition'
  icon: string
  date: string
  details?: string[]
}

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'National Skills Competition Test (NSCT) 2026',
    description: 'Scored 70/100 with 97.2 percentile in the National Skills Competition Test',
    category: 'academic',
    icon: '🏅',
    date: '2026',
    details: ['Score: 70/100', 'Percentile: 97.2', 'Academic Achievement'],
  },
  {
    id: '2',
    title: 'Coderush\'25 Web Hackathon',
    description: 'Participated as a team member in Coderush\'25, contributing to Typing Arena project with Google OAuth integration, backend logic, analytics dashboard and MongoDB schema design',
    category: 'hackathon',
    icon: '🥇',
    date: '2025',
    details: ['Typing Arena Project', 'OAuth Integration', 'Backend Development', 'Analytics Dashboard'],
  },
  {
    id: '3',
    title: 'Punjab Talent Hunt',
    description: 'Participant in Punjab Talent Hunt competition showcasing technical and personal skills',
    category: 'competition',
    icon: '⭐',
    date: '2021 - 2022',
    details: ['Participant', 'Competition', 'Talent Showcase'],
  },
  {
    id: '4',
    title: 'AFAQ Encyclopedia Competition',
    description: 'Participated in AFAQ Encyclopedia Competition demonstrating knowledge and academic excellence',
    category: 'competition',
    icon: '📚',
    date: '2021 - 2022',
    details: ['Participant', 'Academic Competition', 'Knowledge Excellence'],
  },
  {
    id: '5',
    title: 'Best Performance Recognition',
    description: 'School-level recognition for outstanding academic and performance excellence',
    category: 'academic',
    icon: '🌟',
    date: '2020 - 2021',
    details: ['School Recognition', 'Outstanding Performance', 'Academic Excellence'],
  },
  {
    id: '6',
    title: 'CGPA: 3.66',
    description: 'Maintained consistent academic excellence throughout engineering studies at COMSATS',
    category: 'academic',
    icon: '📈',
    date: 'Current',
    details: ['3.66 CGPA', 'Consistent Excellence', 'Top Performer'],
  },
]
