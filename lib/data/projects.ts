import type { Project } from '@/lib/types'

export const featuredProjects: Project[] = [
  {
    id: '1',
    title: 'UniMatch',
    tagline: 'Personalized University Ranking System',
    description:
      'AI-integrated platform that scores and ranks universities against academic profile, financial constraints, geographic preference, and career goals. Solves one-size-fits-all university search problem.',
    shortDescription: 'AI university recommendation platform',
    overview:
      'Backend-driven university recommendation platform combining separate university attributes dataset with QS/THE/ARWU-style ranking metrics. React handles student input, Python/FastAPI handles preprocessing, filtering, and scoring.',
    problemSolved:
      'Students struggle with ineffective university search tools. UniMatch provides data-driven personalized recommendations based on individual profiles and goals.',
    myRole:
      'Led full-stack development, architected ranking pipeline, built React frontend for student input, implemented Python/FastAPI backend for data processing.',
    image: '/projects/unimatch.jpg',
    media: {
      type: 'desktop',
      placeholder: '🎓',
      description: 'University matching dashboard with AI recommendations',
    },
    technologies: ['React.js', 'Python/FastAPI', 'Supabase', 'Tailwind CSS', 'Ranking Datasets', 'AI Integration'],
    features: [
      {
        icon: '🤖',
        title: 'AI-Powered Matching',
        description: 'Machine learning scoring against student profile and preferences',
      },
      {
        icon: '📊',
        title: 'Data-Driven Rankings',
        description: 'Combines QS/THE/ARWU metrics with personal profile analysis',
      },
      {
        icon: '🎯',
        title: 'Personalized Insights',
        description: 'Tailored recommendations based on academic, financial, and geographic factors',
      },
    ],
    tags: ['AI/ML', 'Full Stack', 'Final Year Project'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'left',
    featured: true,
    year: 'Present',
    category: 'AI/ML Platform',
  },
  {
    id: '2',
    title: 'LockTalk',
    tagline: 'Secure Real-Time Messaging Platform',
    description:
      'Privacy-focused messaging system with real-time group communication, authentication, admin controls, and audit logging across web and desktop clients.',
    shortDescription: 'Encrypted real-time messaging app',
    overview:
      'Next.js/Node.js messaging platform with Socket.io for real-time communication. Supports both web and Electron desktop clients with reliable message delivery and scalable architecture.',
    problemSolved:
      'Existing messaging platforms compromise on privacy or performance. LockTalk ensures secure, real-time communication across multiple platforms.',
    myRole:
      'Engineered privacy-focused architecture, integrated Socket.io communication flows, built backend modules for reliable message delivery, developed web and desktop clients.',
    image: '/projects/locktalk.jpg',
    media: {
      type: 'laptop',
      placeholder: '💬',
      description: 'Real-time messaging interface with group chat',
    },
    technologies: ['Next.js', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'Electron'],
    features: [
      {
        icon: '🔒',
        title: 'Privacy Focused',
        description: 'End-to-end encryption for all conversations',
      },
      {
        icon: '⚡',
        title: 'Real-Time Sync',
        description: 'Instant message delivery with Socket.io',
      },
      {
        icon: '👥',
        title: 'Group & Admin Controls',
        description: 'Admin dashboards with audit logging and user management',
      },
    ],
    tags: ['Real-time', 'Full Stack', 'Security'],
    links: {
      live: 'https://v0-frontendlocktalk-rho.vercel.app/',
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'right',
    featured: true,
    year: 2024,
    category: 'Communication',
  },
  {
    id: '3',
    title: 'MemeIQ',
    tagline: 'Social Media Meme-Sharing Application',
    description:
      'Mobile-first social app for image/video meme sharing. Resolved media compression bottleneck causing failed uploads on slower connections.',
    shortDescription: 'Social meme sharing platform',
    overview:
      'Flutter mobile app with Node.js/Express backend. End-to-end file upload workflows using Firebase and Cloudflare R2 storage, deployed on Render for production access.',
    problemSolved:
      'Mobile apps often struggle with large file uploads. MemeIQ optimized the entire pipeline for reliable uploads on slow connections.',
    myRole:
      'Built mobile-first interface with Flutter, implemented backend file handling, integrated Firebase and Cloudflare R2, deployed and maintained production infrastructure.',
    image: '/projects/memeiq.jpg',
    media: {
      type: 'mobile',
      placeholder: '📱',
      description: 'Mobile app with meme feed and upload interface',
    },
    technologies: ['Flutter', 'Node.js', 'Express.js', 'Firebase', 'Cloudflare R2', 'Render'],
    features: [
      {
        icon: '📸',
        title: 'Image & Video Upload',
        description: 'Optimized uploads for slow connections',
      },
      {
        icon: '🎬',
        title: 'Infinite Feed',
        description: 'Smooth-scrolling social feed with real-time updates',
      },
      {
        icon: '☁️',
        title: 'Cloud Storage',
        description: 'Firebase and Cloudflare R2 integration for reliable storage',
      },
    ],
    tags: ['Mobile', 'Social', 'Backend'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'left',
    featured: true,
    year: 2024,
    category: 'Mobile App',
  },
  {
    id: '4',
    title: 'Charcoal Website Clone',
    tagline: 'Premium E-Commerce Platform',
    description:
      'Full e-commerce clone with product listings, cart flow, authentication, and admin dashboard for product and order management.',
    shortDescription: 'Premium e-commerce platform',
    overview:
      'Complete frontend-to-backend shopping workflow using Node.js/Express and MongoDB. Dynamic EJS views connected to Express routes and MongoDB collections.',
    problemSolved:
      'E-commerce sites struggle with poor UX and performance. This platform prioritizes visual appeal, responsive design, and conversion optimization.',
    myRole:
      'Developed full-stack implementation, connected EJS views to backend routes, designed product pages, implemented cart and checkout flows, built admin dashboard.',
    image: '/projects/charcoal.jpg',
    media: {
      type: 'video',
      placeholder: '🛍️',
      description: 'E-commerce product showcase with shopping workflow',
    },
    videoSrc: '/media/videos/Charcoal%20video.mp4',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'EJS'],
    features: [
      {
        icon: '🛍️',
        title: 'Product Listings',
        description: 'Dynamic product pages with detailed information',
      },
      {
        icon: '🛒',
        title: 'Shopping Cart',
        description: 'Persistent cart with real-time pricing',
      },
      {
        icon: '📋',
        title: 'Admin Dashboard',
        description: 'Manage products, orders, and inventory',
      },
    ],
    tags: ['E-Commerce', 'Full Stack', 'Backend'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'right',
    featured: true,
    year: 2024,
    category: 'E-Commerce',
  },
  {
    id: '5',
    title: 'JobSphere',
    tagline: 'Scalable Job Portal',
    description:
      'Job portal supporting secure login/signup, interactive dashboards, and job listing management. Supported 500+ user registrations in first month.',
    shortDescription: 'Job portal platform',
    overview:
      'Group project implementing scalable authentication and dashboard workflows. Designed for high user load with structured backend architecture.',
    problemSolved:
      'Job portals need scalable infrastructure to handle growth. JobSphere provides authentication, dashboards, and job management at scale.',
    myRole:
      'Contributed to architecture design, implemented authentication flows, built scalable dashboard infrastructure supporting 500+ concurrent users.',
    image: '/projects/jobsphere.jpg',
    media: {
      type: 'desktop',
      placeholder: '💼',
      description: 'Job portal dashboard and listings',
    },
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Authentication'],
    features: [
      {
        icon: '🔐',
        title: 'Secure Authentication',
        description: 'Login/signup with secure session management',
      },
      {
        icon: '📊',
        title: 'Interactive Dashboards',
        description: 'Real-time job listings and user profiles',
      },
      {
        icon: '📈',
        title: 'Scalable Architecture',
        description: 'Handles 500+ user registrations efficiently',
      },
    ],
    tags: ['Job Portal', 'Backend', 'Scalability'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'left',
    featured: true,
    year: 2024,
    category: 'SaaS',
  },
  {
    id: '6',
    title: 'TalentBridge',
    tagline: 'Recruitment Workflow Automation',
    description:
      'Automated end-to-end recruitment workflow covering job requests, candidate screening, interviews, and hiring approvals using BPMN.',
    shortDescription: 'Recruitment automation platform',
    overview:
      'Process automation platform using Camunda 7.1 BPMN. Visualizes and automates complex recruitment workflows for enterprises.',
    problemSolved:
      'Manual recruitment workflows are inefficient and error-prone. TalentBridge automates the entire process with visual workflow design.',
    myRole:
      'Designed BPMN workflows for recruitment process, implemented automation logic, created workflow visualizations.',
    image: '/projects/talentbridge.jpg',
    media: {
      type: 'diagram',
      placeholder: '🔀',
      description: 'BPMN workflow diagram for recruitment process',
    },
    technologies: ['Camunda 7.1', 'BPMN', 'Workflow Automation'],
    features: [
      {
        icon: '📋',
        title: 'Job Request Management',
        description: 'Automated job request routing and approval',
      },
      {
        icon: '🎯',
        title: 'Candidate Screening',
        description: 'Workflow-based candidate evaluation',
      },
      {
        icon: '✅',
        title: 'Hiring Approvals',
        description: 'Multi-stage approval workflows',
      },
    ],
    tags: ['Automation', 'BPMN', 'Workflow'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'right',
    featured: true,
    year: 2024,
    category: 'Automation',
  },
  {
    id: '7',
    title: 'Forest Relic Hunt',
    tagline: '3D Adventure Game',
    description:
      '3D game built with Unity featuring exploration, combat, collectibles, and level progression mechanics. Deployed as playable Android APK.',
    shortDescription: '3D adventure game for mobile',
    overview:
      'Game development project using Unity 2022 and C#. Built complete game loop with exploration, combat systems, collectibles, and progression mechanics.',
    problemSolved:
      'Mobile games need engaging mechanics and smooth performance. Forest Relic Hunt delivers compelling gameplay across devices.',
    myRole:
      'Designed game mechanics and levels, implemented combat and collectible systems, built progression tracking, optimized for Android performance.',
    image: '/projects/forest-relic.jpg',
    media: {
      type: 'mobile',
      placeholder: '🎮',
      description: 'Android game with 3D exploration and combat',
    },
    technologies: ['Unity 2022', 'C#', 'Android APK'],
    features: [
      {
        icon: '🌳',
        title: 'Exploration',
        description: '3D environments with interactive elements',
      },
      {
        icon: '⚔️',
        title: 'Combat System',
        description: 'Real-time combat mechanics with enemy AI',
      },
      {
        icon: '🏆',
        title: 'Progression',
        description: 'Collectibles and level advancement system',
      },
    ],
    tags: ['Game Dev', 'Unity', 'Mobile Game'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'left',
    featured: true,
    year: 2024,
    category: 'Gaming',
  },
  {
    id: '8',
    title: 'Typing Arena',
    tagline: 'Typing Competition Platform',
    description:
      'Competitive typing game built during Coderush 25 Web Hackathon. Handled user system, analytics dashboard, Google OAuth, and dashboard backend logic.',
    shortDescription: 'Competitive typing game',
    overview:
      'Hackathon project with real-time typing competitions and analytics. Built user authentication with Google OAuth, MongoDB schemas, and analytics dashboard.',
    problemSolved:
      'Typing practice tools lack engagement. Typing Arena gamifies the experience with real-time competition and meaningful analytics.',
    myRole:
      'Implemented Google OAuth authentication, designed MongoDB schemas, built analytics dashboard backend, created UI under time constraints.',
    image: '/projects/typing-arena.jpg',
    media: {
      type: 'desktop',
      placeholder: '⌨️',
      description: 'Typing competition dashboard with analytics',
    },
    technologies: ['React', 'MongoDB', 'Google OAuth', 'Analytics'],
    features: [
      {
        icon: '🏁',
        title: 'Typing Races',
        description: 'Real-time competitive typing matches',
      },
      {
        icon: '📊',
        title: 'Analytics Dashboard',
        description: 'Detailed performance tracking and statistics',
      },
      {
        icon: '🔐',
        title: 'Google OAuth',
        description: 'Secure user authentication and management',
      },
    ],
    tags: ['Hackathon', 'Real-time', 'Analytics'],
    links: {
      github: 'https://github.com/MANAHILFATIMA72',
    },
    layout: 'right',
    featured: true,
    year: 2025,
    category: 'Web App',
  },
]
