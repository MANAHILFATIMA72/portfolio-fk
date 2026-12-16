export interface Achievement {
  id: string
  title: string
  description: string
  category: 'academic' | 'hackathon' | 'certification' | 'competition' | 'leadership'
  icon: string
  date: string
}

export const achievements: Achievement[] = [
  {
    id: 'nsct',
    title: 'NSCT 2026: 97.2 Percentile',
    description: 'Scored 70/100 in the National Skills Competency Test.',
    category: 'academic',
    icon: '🏅',
    date: '2026',
  },
  {
    id: 'micro1',
    title: 'Micro1 Certified',
    description: 'Certified through Micro1’s technical assessment.',
    category: 'certification',
    icon: '📜',
    date: '2026',
  },
  {
    id: 'coderush',
    title: 'CodeRush ’25 Web Hackathon',
    description: 'Built Typing Arena with a team of 3 at ITU Lahore: Google OAuth, MongoDB schemas and the analytics dashboard backend.',
    category: 'hackathon',
    icon: '💻',
    date: '2025',
  },
  {
    id: 'pixters',
    title: 'Ex-Director, Pixters',
    description: 'Led as a director of Pixters, a university society at COMSATS Lahore.',
    category: 'leadership',
    icon: '🤝',
    date: 'COMSATS',
  },
  {
    id: 'cgpa',
    title: 'CGPA 3.66 / 4.00',
    description: 'Consistent academic performance throughout the Software Engineering degree.',
    category: 'academic',
    icon: '📈',
    date: 'Current',
  },
  {
    id: 'punjab-talent',
    title: 'Punjab Talent Hunt',
    description: 'Participant in the Punjab Talent Hunt competition.',
    category: 'competition',
    icon: '⭐',
    date: '2021 – 2022',
  },
  {
    id: 'afaq',
    title: 'AFAQ Encyclopedia Competition',
    description: 'Participant in the AFAQ Encyclopedia knowledge competition.',
    category: 'competition',
    icon: '📚',
    date: '2021 – 2022',
  },
  {
    id: 'best-performance',
    title: 'Best Performance Recognition',
    description: 'School-level recognition for outstanding academic performance.',
    category: 'academic',
    icon: '🌟',
    date: '2020 – 2021',
  },
]
