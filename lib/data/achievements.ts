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
    title: 'Dean\'s List',
    description: 'Maintained CGPA of 3.66 throughout my academic journey',
    category: 'academic',
    icon: '🏅',
    date: '2023 - 2024',
    details: ['3.66 CGPA', 'Consistent Excellence', 'Top Performer'],
  },
  {
    id: '2',
    title: 'Hackathon Winner',
    description: 'Won first prize in National Tech Hackathon 2023 with an innovative AI solution',
    category: 'hackathon',
    icon: '🥇',
    date: 'Aug 2023',
    details: ['First Prize', 'AI Innovation', 'Team Leadership'],
  },
  {
    id: '3',
    title: 'Open Source Contributor',
    description: 'Active contributor to multiple open source projects with 50+ merged PRs',
    category: 'competition',
    icon: '⭐',
    date: '2023 - 2024',
    details: ['50+ PRs Merged', 'Community Impact', 'Code Quality'],
  },
  {
    id: '4',
    title: 'React Advanced Certification',
    description: 'Completed advanced React certification with distinction',
    category: 'certification',
    icon: '📜',
    date: 'Jun 2023',
    details: ['Advanced Level', 'React Mastery', 'Performance Optimization'],
  },
  {
    id: '5',
    title: 'Full Stack Development Bootcamp',
    description: 'Graduated from intensive full stack bootcamp with honors',
    category: 'certification',
    icon: '🎯',
    date: 'May 2023',
    details: ['With Honors', 'Practical Experience', 'Real Projects'],
  },
  {
    id: '6',
    title: 'AI/ML Innovation Prize',
    description: 'Recognized for innovative machine learning project at university exhibition',
    category: 'competition',
    icon: '🚀',
    date: 'Apr 2024',
    details: ['Innovation Award', 'AI Excellence', 'Technical Depth'],
  },
  {
    id: '7',
    title: 'Flutter Development Expert',
    description: 'Completed professional Flutter certification and built 5+ production apps',
    category: 'certification',
    icon: '📱',
    date: 'Nov 2023',
    details: ['Professional Certified', '5+ Production Apps', 'Cross-platform Mastery'],
  },
  {
    id: '8',
    title: 'Young Developer of the Year',
    description: 'Nominated for Young Developer of the Year award by FAST-NUCES',
    category: 'academic',
    icon: '⚡',
    date: '2024',
    details: ['University Award', 'Tech Leadership', 'Future Potential'],
  },
]
