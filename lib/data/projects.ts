import type { Project } from '@/lib/types'

/**
 * Projects, in display order.
 * To add a screenshot or demo video, put the file in /public/media/images or
 * /public/media/videos and set `media.image` or `media.video` below.
 * To add a repo or demo link, fill `links.github` / `links.live`.
 */
export const projects: Project[] = [
  {
    id: 'pixel-gem-loop',
    title: 'Pixel Gem Loop',
    tagline: 'Pixel-art gem-sorting puzzle game, live on Google Play',
    category: 'game',
    role: 'Unity Developer · SabaSoft Games Studio',
    year: '2026',
    icon: '💎',
    shipped: true,
    highlights: [
      'Built the game from scratch: 50 levels, core gameplay with 4 conveyors and 2 player perks.',
      'Full UI flow with shop, review and in-app purchase panels, plus ad SDK and IAP integration.',
    ],
    tech: ['Unity', 'C#', 'DOTween', 'Ad SDKs', 'IAP'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.kunhargames.pixelgemloop',
    },
  },
  {
    id: 'ak-khaddar',
    title: 'AK · Pure Khaddar House',
    tagline: 'Live e-commerce website for a client’s khaddar clothing brand',
    category: 'web',
    role: 'Web Developer · Client project',
    icon: '🧵',
    shipped: true,
    highlights: [
      'Storefront for handwoven Kamalia khaddar: pret, shaadi wear, unstitched fabric and winter shawls.',
      'Shopping bag, search, wishlist, FAQ, newsletter sign-up and cash-on-delivery messaging, responsive on mobile.',
    ],
    tech: ['React', 'Vercel'],
    links: {
      live: 'https://ak-five-henna.vercel.app',
    },
    media: { image: '/media/images/ak-khaddar.jpg' },
  },
  {
    id: 'forest-relic-hunt',
    title: 'Forest Relic Hunt',
    tagline: '3D adventure puzzle game, semester final lab project',
    category: 'game',
    role: 'Solo Unity Developer · Semester project',
    icon: '🌲',
    highlights: [
      'Exploration, randomized clue spawns, day/night progression, portals, a tomb arena and win/lose states.',
      'NavMesh enemy AI, sword combat, touch controls and persistent scene state; built and tested as an Android APK.',
    ],
    tech: ['Unity', 'C#', 'NavMesh', 'Mixamo', 'Android'],
    links: {},
  },
  {
    id: 'locktalk',
    title: 'LockTalk',
    tagline: 'Secure real-time messaging for web and desktop',
    category: 'web',
    role: 'Full-Stack Developer',
    icon: '🔐',
    highlights: [
      'Messaging platform with authentication, admin controls and audit logging on web and Electron desktop clients.',
      'Socket.io keeps delivery reliable across simultaneous sessions, with Diffie–Hellman key exchange.',
    ],
    tech: ['Next.js', 'Node.js', 'Socket.io', 'MongoDB', 'Electron'],
    links: {
      live: 'https://v0-frontendlocktalk-rho.vercel.app/',
    },
  },
  {
    id: 'unimatch',
    title: 'UniMatch',
    tagline: 'Personalized university ranking system (Final Year Project)',
    category: 'web',
    role: 'Backend Developer · FYP',
    year: '2026',
    icon: '🎓',
    highlights: [
      'FastAPI and Supabase backend for a cross-platform app that ranks universities by each student’s profile and preferences.',
      'Researched university datasets and designed a custom weighted scoring formula for personalized rankings.',
    ],
    tech: ['Python', 'FastAPI', 'Supabase', 'React', 'React Native'],
    links: {},
  },
  {
    id: 'jobsphere',
    title: 'JobSphere',
    tagline: 'Job portal connecting job seekers and employers',
    category: 'web',
    role: 'Full-Stack Developer · Team project',
    icon: '💼',
    highlights: [
      'Job posting, applications and application tracking for seekers and employers.',
      'Built the admin module: user management, account activation/deactivation and platform analytics.',
    ],
    tech: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    links: {},
  },
  {
    id: 'memeiq',
    title: 'MemeIQ',
    tagline: 'Meme-sharing mobile app',
    category: 'mobile',
    role: 'Mobile App Developer',
    icon: '😂',
    highlights: [
      'Flutter app with post creation, sharing, likes, comments and user profiles.',
      'End-to-end media upload with Firebase and Cloudflare R2, backed by a Node.js API on Render.',
    ],
    tech: ['Flutter', 'Node.js', 'Firebase', 'Cloudflare R2', 'Render'],
    links: {},
  },
  {
    id: 'charcoal',
    title: 'Charcoal',
    tagline: 'E-commerce web app for a clothing brand',
    category: 'web',
    role: 'Full-Stack Developer · Solo',
    icon: '🛍️',
    highlights: [
      'Product listings, cart, order management, authentication and a role-based admin dashboard.',
      'Dynamic EJS views wired to Express routes and MongoDB for the complete shopping workflow.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    links: {},
    media: { video: '/media/videos/Charcoal video.mp4' },
  },
  {
    id: 'typing-arena',
    title: 'Typing Arena',
    tagline: 'CodeRush ’25 hackathon project, ITU Lahore',
    category: 'web',
    role: 'Backend Developer · Team of 3',
    year: '2025',
    icon: '⌨️',
    highlights: [
      'Owned the user system: Google OAuth login and MongoDB schemas.',
      'Built the analytics dashboard backend logic under hackathon time limits.',
    ],
    tech: ['Node.js', 'MongoDB', 'Google OAuth'],
    links: {},
  },
  {
    id: 'asteroid-avoider',
    title: 'Asteroid Avoider',
    tagline: 'Mobile survival game',
    category: 'game',
    role: 'Unity Developer',
    icon: '☄️',
    highlights: [
      'Touch-controlled ship with screen wrapping, random asteroid and homing-missile spawns.',
      'Difficulty that rises over time.',
    ],
    tech: ['Unity', 'C#', 'Touch input'],
    links: {},
  },
  {
    id: 'fps-survival',
    title: 'FPS Survival',
    tagline: 'Objective-driven first-person game',
    category: 'game',
    role: 'Unity Developer',
    icon: '🎯',
    highlights: [
      'Enemy AI, combat, interactive doors, trigger prompts, health and hazard pickups.',
    ],
    tech: ['Unity', 'C#', 'AI Navigation'],
    links: {},
  },
  {
    id: 'talentbridge',
    title: 'TalentBridge',
    tagline: 'Recruitment workflow automation',
    category: 'web',
    role: 'Process Automation Developer',
    icon: '🔄',
    highlights: [
      'Automated an end-to-end recruitment workflow: job requests, screening, interviews and hiring approvals.',
    ],
    tech: ['Camunda 7', 'BPMN'],
    links: {},
  },
]
