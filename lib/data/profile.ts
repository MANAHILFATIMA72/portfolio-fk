/**
 * Portfolio Profile Data
 * All profile information is managed here for scalability
 */

import type { Profile, ExperienceEntry, Skill, Project } from '@/lib/types'

export const profileData: Profile = {
  name: 'Manahil Fatima',
  title: 'Full-Stack & Mobile Developer',
  subtitle: 'Building AI-powered solutions, mobile apps & games',
  bio: 'Software Engineering student at COMSATS University Islamabad with 3.66 CGPA. I build full-stack web applications, React Native/Flutter mobile apps, and Unity games. Experienced with real-time systems, authentication, and AI-integrated platforms. 10+ projects completed using React.js, Node.js, Python/FastAPI, and cloud deployment on Render & Railway.',
  email: 'manahilfatima72809@gmail.com',
  phone: '+92 325 3539735',
  location: 'Lahore, Pakistan',
  resume: '/resume/Manahil_Fatima.pdf',
  social: [
    {
      label: 'GitHub',
      url: 'https://github.com/MANAHILFATIMA72',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/manahilfatima-dev/',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      url: 'mailto:manahilfatima72809@gmail.com',
      icon: 'mail',
    },
    {
      label: 'Resume',
      url: '/resume/Manahil_Fatima.pdf',
      icon: 'download',
    },
    {
      label: 'Call',
      url: 'tel:+923253539735',
      icon: 'phone',
    },
  ],
}

export const experienceData: ExperienceEntry[] = [
  {
    id: '1',
    role: 'Senior Product Designer',
    company: 'Vercel',
    description:
      'Led design and implementation of next-generation UI components. Collaborated with product and engineering teams to deliver pixel-perfect solutions at scale.',
    startDate: '2023-01',
    current: true,
    location: 'San Francisco, CA',
    tags: ['Design Systems', 'React', 'TypeScript', 'Tailwind CSS'],
    companyUrl: 'https://vercel.com',
  },
  {
    id: '2',
    role: 'Frontend Engineer',
    company: 'Linear',
    description:
      'Developed and maintained core UI components and workflows. Focused on accessibility, performance, and delightful user interactions.',
    startDate: '2021-06',
    endDate: '2022-12',
    current: false,
    location: 'Remote',
    tags: ['React', 'TypeScript', 'GraphQL', 'Figma'],
    companyUrl: 'https://linear.app',
  },
  {
    id: '3',
    role: 'UI/UX Designer',
    company: 'Stripe',
    description:
      'Designed and prototyped features for Stripe Dashboard. Conducted user research and usability testing to inform design decisions.',
    startDate: '2020-03',
    endDate: '2021-05',
    current: false,
    location: 'Remote',
    tags: ['Figma', 'User Research', 'Prototyping', 'CSS'],
    companyUrl: 'https://stripe.com',
  },
]

export const skillsData: Skill[] = [
  {
    category: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Astro',
      'Vue.js',
    ],
  },
  {
    category: 'Design',
    items: ['Figma', 'Prototyping', 'Design Systems', 'UX/UI', 'Accessibility'],
  },
  {
    category: 'Tools',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'DevTools',
      'Webpack',
      'Docker',
      'Notion',
    ],
  },
  {
    category: 'Design Principles',
    items: [
      'Accessibility (WCAG)',
      'Performance',
      'User Research',
      'Responsive Design',
      'Mobile-First',
    ],
  },
]

export const featuredProjects: Project[] = [
  {
    id: '1',
    title: 'Design System',
    shortDescription: 'Comprehensive UI component library',
    description:
      'Built a scalable design system with 50+ components, comprehensive documentation, and interactive examples. Improved development velocity by 40% across teams.',
    image: '/projects/design-system.jpg',
    tags: ['Design Systems', 'React', 'TypeScript', 'Storybook'],
    link: 'https://example.com',
    github: 'https://github.com/example/design-system',
    featured: true,
    year: 2024,
    category: 'Design System',
  },
  {
    id: '2',
    title: 'Analytics Dashboard',
    shortDescription: 'Real-time data visualization platform',
    description:
      'Designed and developed a real-time analytics dashboard with interactive charts, custom visualizations, and advanced filtering. Supports 100k+ daily active users.',
    image: '/projects/analytics.jpg',
    tags: ['Next.js', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    link: 'https://example.com',
    github: 'https://github.com/example/analytics',
    featured: true,
    year: 2024,
    category: 'Full Stack',
  },
  {
    id: '3',
    title: 'Mobile App',
    shortDescription: 'Native iOS and Android application',
    description:
      'Created a cross-platform mobile app with React Native. Focused on performance, accessibility, and seamless user experience across devices.',
    image: '/projects/mobile.jpg',
    tags: ['React Native', 'TypeScript', 'Firebase', 'Figma'],
    link: 'https://example.com',
    featured: true,
    year: 2023,
    category: 'Mobile',
  },
]
