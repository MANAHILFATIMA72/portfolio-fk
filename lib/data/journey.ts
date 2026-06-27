export interface JourneyMilestone {
  id: string
  year: string
  title: string
  description: string
  icon: string
  tags: string[]
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: '1',
    year: '2021',
    title: 'Started Software Engineering',
    description: 'Began my journey at FAST-NUCES with fundamentals in programming and computer science principles.',
    icon: '🎓',
    tags: ['Education', 'Foundation'],
  },
  {
    id: '2',
    year: '2022',
    title: 'Learned Web Development',
    description: 'Mastered HTML, CSS, JavaScript, and React. Built first web projects and learned modern development practices.',
    icon: '🌐',
    tags: ['Frontend', 'Web', 'React'],
  },
  {
    id: '3',
    year: '2022',
    title: 'Built Full Stack Projects',
    description: 'Developed end-to-end applications using Next.js, TypeScript, and databases. Created projects from concept to deployment.',
    icon: '⚙️',
    tags: ['Backend', 'Full Stack', 'Next.js'],
  },
  {
    id: '4',
    year: '2023',
    title: 'Started Flutter Development',
    description: 'Ventured into mobile development with Flutter. Built cross-platform iOS and Android applications.',
    icon: '📱',
    tags: ['Mobile', 'Flutter', 'Native'],
  },
  {
    id: '5',
    year: '2023',
    title: 'Built AI Projects',
    description: 'Explored Machine Learning and AI integrations. Created intelligent systems using Python and modern AI frameworks.',
    icon: '🤖',
    tags: ['AI', 'Machine Learning', 'Python'],
  },
  {
    id: '6',
    year: '2023',
    title: 'Participated in Hackathons',
    description: 'Competed in multiple hackathons. Won awards for innovation and technical excellence.',
    icon: '🏆',
    tags: ['Hackathon', 'Competition', 'Team'],
  },
  {
    id: '7',
    year: '2024',
    title: 'Current: Final Year Project',
    description: 'Working on a comprehensive final year project combining all learned skills. Building a scalable product with real-world impact.',
    icon: '🚀',
    tags: ['Final Year', 'Capstone', 'Production'],
  },
]
