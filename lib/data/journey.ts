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
    description: 'Started the Software Engineering degree. Learned programming fundamentals, data structures and core computer science.',
    icon: '🎓',
    tags: ['Education', 'Foundation'],
  },
  {
    id: '2',
    year: '2024',
    title: 'Web Development Foundation',
    description: 'Learned HTML, CSS and JavaScript, built my first web projects and moved on to React.',
    icon: '🌐',
    tags: ['Frontend', 'Web', 'React'],
  },
  {
    id: '3',
    year: '2024',
    title: 'Full-Stack Development',
    description: 'Built end-to-end apps with Node.js, Express and MongoDB, from concept to deployment, including JobSphere and Charcoal.',
    icon: '⚙️',
    tags: ['Backend', 'Full Stack', 'MERN'],
  },
  {
    id: '4',
    year: '2025',
    title: 'Mobile Development',
    description: 'Moved into mobile with Flutter and built MemeIQ, a meme-sharing app with media upload.',
    icon: '📱',
    tags: ['Mobile', 'Flutter'],
  },
  {
    id: '5',
    year: '2025',
    title: 'Real-Time Systems & Hackathons',
    description: 'Built LockTalk, a secure real-time messaging platform, and competed in CodeRush ’25 at ITU with Typing Arena.',
    icon: '⚡',
    tags: ['Socket.io', 'Electron', 'Hackathon'],
  },
  {
    id: '6',
    year: '2026',
    title: 'Game Development with Unity',
    description: 'Started building games in Unity and C#: Forest Relic Hunt (a 3D adventure game for my semester final lab project), Asteroid Avoider and an FPS survival game.',
    icon: '🎮',
    tags: ['Game Dev', 'Unity', 'C#'],
  },
  {
    id: '7',
    year: 'Jul 2026',
    title: 'Junior Unity Developer at SabaSoft Games Studio',
    description: 'Built Pixel Gem Loop from scratch (now live on Google Play) and 30 levels plus 3 features for Arrow Rush.',
    icon: '🏢',
    tags: ['Industry', 'Unity', 'Shipped'],
  },
  {
    id: '8',
    year: 'Present',
    title: 'Final Year: UniMatch FYP',
    description: 'Building UniMatch, a personalized university ranking system, as my final year project. Graduating January 2027.',
    icon: '🚀',
    tags: ['Final Year', 'FYP', 'FastAPI'],
  },
]
