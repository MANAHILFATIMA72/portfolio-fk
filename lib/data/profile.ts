import type { Profile, ExperienceEntry } from '@/lib/types'

export const profileData: Profile = {
  name: 'Manahil Fatima',
  title: 'Unity Game Developer & Full-Stack Developer',
  bio: 'Final-year Software Engineering student at COMSATS Lahore. I build mobile games in Unity and C#, and full-stack web and mobile apps with React, Next.js, Node.js, FastAPI and Flutter.',
  email: 'manahilfatima72809@gmail.com',
  phone: '+92 325 3539735',
  whatsapp: 'https://wa.me/923253539735',
  location: 'Lahore, Pakistan',
  github: 'https://github.com/MANAHILFATIMA72',
  linkedin: 'https://www.linkedin.com/in/manahilfatima-dev/',
  resumes: [
    { label: 'Full-Stack CV', url: '/resume/Manahil_Fatima_Full_Stack_CV.pdf' },
    { label: 'Unity / Game Dev CV', url: '/resume/Manahil_Fatima_Unity_Developer_CV.pdf' },
  ],
  social: [
    { label: 'GitHub', url: 'https://github.com/MANAHILFATIMA72', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/manahilfatima-dev/', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:manahilfatima72809@gmail.com', icon: 'mail' },
  ],
  highlights: [
    { value: '80', label: 'levels shipped across two studio games' },
    { value: '3.66', label: 'CGPA at COMSATS Lahore' },
    { value: '97.2', label: 'NSCT percentile' },
  ],
}

export const experienceData: ExperienceEntry[] = [
  {
    id: 'sabasoft',
    role: 'Junior Unity Developer',
    company: 'SabaSoft Games Studio',
    product: 'Casual mobile games',
    period: 'Jul 2026 – Oct 2026',
    location: 'Lahore',
    summary:
      'Built and shipped casual mobile puzzle games in Unity and C# as part of a studio team.',
    highlights: [
      'Built Pixel Gem Loop from scratch, now live on Google Play (published by Kunhar Games): 50 levels, core gameplay with 4 conveyors and 2 player perks.',
      'Built the full UI flow (gameplay, win, lose, restart, shop, review and in-app purchase panels) and integrated ad SDKs and in-app purchases.',
      'Built 30 new levels and 3 new features for an upcoming Arrow Rush update, fixed existing bugs and refreshed the UI and animations.',
      'Integrated artist-provided shaders, animated gameplay and UI with DOTween, took part in code reviews and optimized performance for mobile.',
    ],
    tech: ['Unity', 'C#', 'DOTween', 'Ad SDKs', 'In-app purchases', 'Jira'],
    link: {
      label: 'Pixel Gem Loop on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.kunhargames.pixelgemloop',
    },
  },
]
