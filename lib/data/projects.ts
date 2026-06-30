import type { Project } from '@/lib/types'

export const featuredProjects: Project[] = [
  {
    id: '4',
    title: 'JobSphere',
    tagline: 'AI-Powered Recruitment Dashboard',
    description:
      'A comprehensive recruiting platform with analytics, job listings management, and applicant tracking. Designed for recruiters to streamline hiring workflows and make data-driven decisions.',
    shortDescription: 'Recruitment management platform',
    overview:
      'JobSphere transforms the recruitment process with an intuitive dashboard, real-time analytics, and intelligent applicant tracking. Recruiters can manage jobs, track candidates, and optimize hiring workflows all in one place.',
    problemSolved:
      'Recruiters juggle multiple tools to manage hiring. JobSphere consolidates job listings, applicant tracking, and analytics into a single, powerful platform.',
    myRole:
      'Led product design and frontend development. Built the analytics dashboard with real-time data visualization, designed the recruitment workflows, and implemented the applicant tracking system.',
    image: '/projects/jobsphere.jpg',
    media: {
      type: 'desktop',
      placeholder: '📊',
      description: 'Modern recruitment dashboard with analytics and job listings',
    },
    technologies: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'PostgreSQL', 'Node.js', 'Stripe'],
    features: [
      {
        icon: '📈',
        title: 'Analytics Dashboard',
        description: 'Real-time metrics on hiring performance and funnel analysis',
      },
      {
        icon: '📋',
        title: 'Job Management',
        description: 'Create, publish, and manage job postings across multiple platforms',
      },
      {
        icon: '🎯',
        title: 'Applicant Tracking',
        description: 'Track candidates through stages with custom workflows',
      },
    ],
    tags: ['SaaS', 'Analytics', 'Product Design'],
    links: {
      live: 'https://jobsphere-ai.com',
      github: 'https://github.com/manahil-fatima/jobsphere',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 2024,
    category: 'SaaS',
  },
  {
    id: '5',
    title: 'Charcoal Website Clone',
    tagline: 'Premium E-Commerce Platform',
    description:
      'A modern e-commerce experience inspired by premium shopping platforms. Features product discovery, cart management, and seamless checkout with stunning visual presentation.',
    shortDescription: 'Premium e-commerce platform',
    overview:
      'Built a high-performance e-commerce platform with beautiful product pages, smooth transitions, and an intuitive shopping experience. Focus on conversion optimization and user delight.',
    problemSolved:
      'E-commerce sites often struggle with poor user experience and slow performance. This platform prioritizes visual appeal, responsive design, and conversion optimization.',
    myRole:
      'Designed the entire user experience, built the product pages, implemented shopping cart, and optimized for mobile. Achieved 90+ Lighthouse scores.',
    image: '/projects/charcoal.jpg',
    media: {
      type: 'video',
      placeholder: '🛍️',
      description: 'Product showcase with shopping cart and checkout flow',
    },
    videoSrc: '/media/videos/Charcoal%20video.mp4',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Stripe', 'Shopify'],
    features: [
      {
        icon: '🎨',
        title: 'Product Pages',
        description: 'Stunning product presentations with image galleries and details',
      },
      {
        icon: '🛒',
        title: 'Smart Cart',
        description: 'Persistent cart with real-time pricing and inventory sync',
      },
      {
        icon: '💳',
        title: 'Smooth Checkout',
        description: 'One-page checkout with multiple payment methods',
      },
    ],
    tags: ['E-Commerce', 'Frontend', 'UX Design'],
    links: {
      live: 'https://charcoal-shop.com',
      github: 'https://github.com/manahil-fatima/charcoal',
      caseStudy: '#',
    },
    layout: 'right',
    featured: true,
    year: 2024,
    category: 'E-Commerce',
  },
  {
    id: '2',
    title: 'MemeIQ',
    tagline: 'AI University Recommendation Platform',
    description:
      'An intelligent university recommendation system that uses machine learning to match students with their ideal universities based on academic profile, interests, and career goals.',
    shortDescription: 'AI-powered university matching platform',
    overview:
      'UniMatch revolutionizes the college search process by leveraging advanced AI algorithms to provide personalized university recommendations. The platform analyzes student profiles, preferences, and historical data to surface the best matches, significantly reducing research time.',
    problemSolved:
      'Students spend hours researching universities without clear guidance. UniMatch eliminates decision paralysis by providing data-driven recommendations tailored to each student\'s unique profile.',
    myRole:
      'Led the full-stack development and UI/UX design. Architected the recommendation engine, designed the dashboard interface, and implemented real-time preference filtering.',
    image: '/projects/unimatch.jpg',
    media: {
      type: 'desktop',
      placeholder: '💻',
      description: 'AI-powered matching dashboard',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'TensorFlow.js', 'Tailwind CSS', 'PostgreSQL', 'Framer Motion'],
    features: [
      {
        icon: '🤖',
        title: 'AI Matching Algorithm',
        description: 'Machine learning-powered recommendations based on 50+ data points',
      },
      {
        icon: '📊',
        title: 'Interactive Dashboard',
        description: 'Real-time data visualization and filtering of university matches',
      },
      {
        icon: '🎯',
        title: 'Personalized Insights',
        description: 'Detailed analysis of match compatibility and success rates',
      },
    ],
    tags: ['AI/ML', 'Full Stack', 'Product Design'],
    links: {
      live: 'https://unimatch-ai.com',
      github: 'https://github.com/manahil-fatima/unimatch',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 'Present',
    category: 'AI/ML Platform',
  },
  {
    id: '2',
    title: 'MemeIQ',
    tagline: 'Social Media Platform for Meme Creators',
    description:
      'A vibrant social platform where meme creators can share content, engage with communities, and monetize their creative work through real-time interactions and exclusive features.',
    shortDescription: 'Social meme creation platform',
    overview:
      'MemeIQ is a full-featured social platform designed specifically for meme creators and enthusiasts. With an intuitive mobile-first interface, real-time feeds, interactive comments, and video support, it\'s the home for viral creativity.',
    problemSolved:
      'Existing social platforms lack features tailored to meme creators. MemeIQ provides specialized tools, community features, and monetization options built from the ground up for creative expression.',
    myRole:
      'Designed and developed the iOS and Android experience. Built the real-time feed system, implemented video processing pipeline, and created the comment system with rich interactions.',
    image: '/projects/memeiq.jpg',
    media: {
      type: 'mobile',
      placeholder: '📱',
      description: 'Premium iPhone mockup with feed, upload, and profile screens',
    },
    technologies: ['React Native', 'TypeScript', 'Firebase', 'GraphQL', 'Figma', 'Redux', 'FFmpeg'],
    features: [
      {
        icon: '📸',
        title: 'Infinite Feed',
        description: 'Smooth-scrolling feed with real-time updates and personalized content',
      },
      {
        icon: '🎬',
        title: 'Video Support',
        description: 'Create and share videos with automatic compression and optimization',
      },
      {
        icon: '💬',
        title: 'Rich Comments',
        description: 'Threaded comments with reactions, replies, and live notifications',
      },
    ],
    tags: ['Mobile', 'Social', 'Real-time'],
    links: {
      live: 'https://memeiq-social.com',
      github: 'https://github.com/manahil-fatima/memeiq',
      caseStudy: '#',
    },
    layout: 'right',
    featured: true,
    year: 2025,
    category: 'Social Platform',
  },
  {
    id: '8',
    title: 'Typing Arena',
    tagline: 'Competitive Typing Platform',
    description:
      'A competitive typing game and dashboard where users compete in real-time typing races, track statistics, and climb leaderboards. Built with real-time multiplayer capabilities.',
    shortDescription: 'Typing competition platform',
    overview:
      'Typing Arena makes speed typing fun and competitive. Race against others in real-time, track your progress with detailed analytics, and climb global leaderboards.',
    problemSolved:
      'Typing practice tools are often boring. Typing Arena gamifies the experience with real-time competition, engaging UI, and meaningful progression tracking.',
    myRole:
      'Built the real-time multiplayer system using WebSockets, designed the competitive interface, created the analytics dashboard, and implemented the leaderboard system.',
    image: '/projects/typing-arena.jpg',
    media: {
      type: 'desktop',
      placeholder: '⌨️',
      description: 'Typing dashboard with real-time competition and statistics',
    },
    technologies: ['React', 'TypeScript', 'WebSocket', 'Recharts', 'Node.js', 'Redis', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      {
        icon: '🏁',
        title: 'Real-Time Races',
        description: 'Compete against players worldwide in real-time typing races',
      },
      {
        icon: '📊',
        title: 'Stats Dashboard',
        description: 'Detailed analytics on WPM, accuracy, and improvement over time',
      },
      {
        icon: '🏆',
        title: 'Leaderboards',
        description: 'Global rankings and seasonal competitions with rewards',
      },
    ],
    tags: ['Competitive Gaming', 'Real-time', 'Analytics'],
    links: {
      live: 'https://typingarena-competitive.com',
      github: 'https://github.com/manahil-fatima/typing-arena',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 2025,
    category: 'Gaming',
  },
  {
    id: '3',
    title: 'LockTalk',
    tagline: 'End-to-End Encrypted Messaging Platform',
    description:
      'A secure, real-time messaging application with end-to-end encryption, ensuring private conversations between users. Built with modern web technologies for speed and reliability.',
    shortDescription: 'Encrypted messaging platform',
    overview:
      'LockTalk combines military-grade encryption with a beautiful, intuitive interface for secure communication. Real-time message delivery, read receipts, and typing indicators provide a seamless chat experience while maintaining privacy.',
    problemSolved:
      'Users need a messaging platform that doesn\'t compromise on privacy. LockTalk ensures all conversations are encrypted end-to-end while maintaining the responsiveness users expect.',
    myRole:
      'Architected the encryption system, built the real-time messaging infrastructure, and designed the chat interface. Implemented WebSocket-based communication with automatic reconnection handling.',
    image: '/projects/locktalk.jpg',
    media: {
      type: 'laptop',
      placeholder: '💬',
      description: 'Browser-based messaging interface with real-time chat',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'WebSocket', 'TweetNaCl.js', 'Node.js', 'PostgreSQL'],
    features: [
      {
        icon: '🔒',
        title: 'E2E Encryption',
        description: 'Military-grade encryption using NaCl cryptography',
      },
      {
        icon: '⚡',
        title: 'Real-time Chat',
        description: 'Instant message delivery with WebSocket support',
      },
      {
        icon: '👥',
        title: 'Group Chats',
        description: 'Create group conversations with end-to-end encryption for all members',
      },
    ],
    tags: ['Security', 'Real-time', 'Full Stack'],
    links: {
      live: 'https://locktalk-secure.com',
      github: 'https://github.com/manahil-fatima/locktalk',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 2025,
    category: 'Communication',
  },
  {
    id: '6',
    title: 'Forest Relic Hunt',
    tagline: 'Mobile Adventure Game',
    description:
      'An engaging mobile game where players explore enchanted forests, solve puzzles, and collect ancient relics. Built with modern game development practices for smooth performance.',
    shortDescription: 'Adventure mobile game',
    overview:
      'Forest Relic Hunt combines beautiful 2D graphics, engaging gameplay, and progression systems to create an addictive gaming experience. Perfect for both casual and dedicated players.',
    problemSolved:
      'Creating engaging mobile games requires balancing performance, beautiful visuals, and smooth gameplay. Forest Relic Hunt achieves all three.',
    myRole:
      'Designed game mechanics and progression systems. Built the game engine using React Native, implemented graphics pipeline, and created the backend player progression system.',
    image: '/projects/forest-relic.jpg',
    media: {
      type: 'mobile',
      placeholder: '🎮',
      description: 'Android game preview with gameplay screens and UI',
    },
    technologies: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'Pixel Art', 'Node.js', 'MongoDB'],
    features: [
      {
        icon: '🌳',
        title: 'Rich World',
        description: 'Multiple forest levels with unique challenges and aesthetics',
      },
      {
        icon: '🧩',
        title: 'Puzzle System',
        description: 'Challenging environmental puzzles that unlock new areas',
      },
      {
        icon: '🏆',
        title: 'Progression',
        description: 'Unlock relics, achievements, and power-ups as you play',
      },
    ],
    tags: ['Gaming', 'Mobile', 'Game Dev'],
    links: {
      live: 'https://play.google.com/store/apps/details?id=com.manahil.forestrelichunt',
      github: 'https://github.com/manahil-fatima/forest-relic-hunt',
    },
    layout: 'right',
    featured: true,
    year: 2026,
    category: 'Gaming',
  },
  {
    id: '7',
    title: 'TalentBridge',
    tagline: 'Talent Connection Platform',
    description:
      'A workflow visualization platform connecting talent seekers with qualified professionals. Uses intelligent matching algorithms and process visualization to streamline connections.',
    shortDescription: 'Talent matching platform',
    overview:
      'TalentBridge simplifies talent discovery through intuitive workflow diagrams, profile visualization, and smart matching. Organizations can see the entire process and make informed decisions.',
    problemSolved:
      'Connecting talent with opportunities is complex. TalentBridge visualizes the entire process, making it easy to understand connections and opportunities.',
    myRole:
      'Designed the workflow visualization system, built interactive diagrams using D3.js, and created the matching algorithm integration.',
    image: '/projects/talentbridge.jpg',
    media: {
      type: 'diagram',
      placeholder: '🔀',
      description: 'Workflow process diagram with connection visualization',
    },
    technologies: ['React', 'TypeScript', 'D3.js', 'Tailwind CSS', 'Node.js', 'GraphQL', 'PostgreSQL'],
    features: [
      {
        icon: '🔗',
        title: 'Connection Mapping',
        description: 'Visual representation of talent-to-opportunity connections',
      },
      {
        icon: '🎯',
        title: 'Smart Matching',
        description: 'AI-powered algorithm suggests best-fit matches',
      },
      {
        icon: '📊',
        title: 'Analytics',
        description: 'Track matching success rates and engagement metrics',
      },
    ],
    tags: ['Visualization', 'AI/ML', 'Enterprise'],
    links: {
      live: 'https://talentbridge-connect.com',
      github: 'https://github.com/manahil-fatima/talentbridge',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 2026,
    category: 'SaaS',
  },
  {
    id: '1',
    title: 'UniMatch',
    tagline: 'AI University Recommendation Platform',
    description:
      'An intelligent university recommendation system that uses machine learning to match students with their ideal universities based on academic profile, interests, and career goals.',
    shortDescription: 'AI-powered university matching platform',
    overview:
      'UniMatch revolutionizes the college search process by leveraging advanced AI algorithms to provide personalized university recommendations. The platform analyzes student profiles, preferences, and historical data to surface the best matches, significantly reducing research time.',
    problemSolved:
      'Students spend hours researching universities without clear guidance. UniMatch eliminates decision paralysis by providing data-driven recommendations tailored to each student\'s unique profile.',
    myRole:
      'Led the full-stack development and UI/UX design. Architected the recommendation engine, designed the dashboard interface, and implemented real-time preference filtering.',
    image: '/projects/unimatch.jpg',
    media: {
      type: 'desktop',
      placeholder: '💻',
      description: 'AI-powered matching dashboard',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'TensorFlow.js', 'Tailwind CSS', 'PostgreSQL', 'Framer Motion'],
    features: [
      {
        icon: '🤖',
        title: 'AI Matching Algorithm',
        description: 'Machine learning-powered recommendations based on 50+ data points',
      },
      {
        icon: '📊',
        title: 'Interactive Dashboard',
        description: 'Real-time data visualization and filtering of university matches',
      },
      {
        icon: '🎯',
        title: 'Personalized Insights',
        description: 'Detailed analysis of match compatibility and success rates',
      },
    ],
    tags: ['AI/ML', 'Full Stack', 'Product Design'],
    links: {
      live: 'https://unimatch-ai.com',
      github: 'https://github.com/manahil-fatima/unimatch',
      caseStudy: '#',
    },
    layout: 'left',
    featured: true,
    year: 'Present',
    category: 'AI/ML Platform',
  },
]
