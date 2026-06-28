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
    year: 'Feb 2023',
    title: 'Enrolled at COMSATS University Lahore',
    description: 'Started Software Engineering degree program. Learned fundamentals in programming, data structures, and computer science principles.',
    icon: '🎓',
    tags: ['Education', 'Foundation'],
  },
  {
    id: '2',
    year: '2024',
    title: 'Web Development Foundation',
    description: 'Mastered HTML, CSS, JavaScript. Built first web projects and learned modern development practices with React.',
    icon: '🌐',
    tags: ['Frontend', 'Web', 'React'],
  },
  {
    id: '3',
    year: '2024',
    title: 'Full Stack Development',
    description: 'Developed end-to-end applications using Next.js, TypeScript, Node.js, and databases. Created projects from concept to deployment.',
    icon: '⚙️',
    tags: ['Backend', 'Full Stack', 'Next.js'],
  },
  {
    id: '4',
    year: '2025',
    title: 'Mobile Development',
    description: 'Ventured into mobile development with Flutter. Built cross-platform iOS and Android applications.',
    icon: '📱',
    tags: ['Mobile', 'Flutter', 'Native'],
  },
  {
    id: '5',
    year: '2025',
    title: 'AI & ML Exploration',
    description: 'Explored Machine Learning and AI integrations. Created intelligent systems using Python and modern AI frameworks.',
    icon: '🤖',
    tags: ['AI', 'Machine Learning', 'Python'],
  },
  {
    id: '6',
    year: '2026',
    title: 'Portfolio Projects',
    description: 'Built portfolio of real-world projects: UniMatch, MemeIQ, LockTalk, JobSphere, and more showcasing diverse skill sets.',
    icon: '🎯',
    tags: ['Projects', 'Full Stack', 'Portfolio'],
  },
  {
    id: '7',
    year: '2026',
    title: 'Game Development with Unity',
    description: 'Ventured into game development using Unity engine. Created interactive 2D and 3D games with physics, animations, and multiplayer capabilities.',
    icon: '🎮',
    tags: ['Game Dev', 'Unity', 'C#'],
  },
  {
    id: '8',
    year: 'Present',
    title: '8th Semester - Final Year',
    description: 'Current status: 8th Semester with 3.66 CGPA. Working on capstone project and preparing for graduation.',
    icon: '🚀',
    tags: ['Final Year', 'Capstone', 'COMSATS'],
  },
]
