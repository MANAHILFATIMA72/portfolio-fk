# Premium Featured Projects Section

This document explains the architecture and customization of the premium Featured Projects section.

## Overview

The Featured Projects section showcases 8 premium projects with Apple-like product page presentation. Each project is displayed as a full-screen showcase with alternating left/right layouts, device mockups, and rich project details.

## Architecture

### Components

**`/components/projects/project-card.tsx`**
- Main component for displaying individual projects
- Handles alternating layouts (left/right)
- Displays project details, features, and CTAs
- Responsive design with mobile optimization

**`/components/projects/device-mockups.tsx`**
- Reusable device mockup components
- Supports: mobile, laptop, desktop, tablet, image, video, gallery, diagram
- Framer Motion animations for smooth interactions
- Premium glass morphism styling

**`/components/sections/featured-projects.tsx`**
- Main section component
- Renders all featured projects
- Includes intro and CTA sections
- Manages data from projects.ts

### Data Structure

**`/lib/data/projects.ts`**
- Contains all 8 featured projects
- Completely data-driven (no hardcoding in components)
- Scalable to any number of projects

**`/lib/types/index.ts`**
- TypeScript interfaces for projects
- Defines Project, ProjectFeature, ProjectMedia types

## Featured Projects

### 1. UniMatch - AI University Recommendation Platform
- **Layout**: Left content, right desktop mockup
- **Media Type**: Desktop
- **Focus**: AI-powered matching, analytics dashboard
- **Technologies**: React, Next.js, TypeScript, TensorFlow.js, Tailwind CSS, PostgreSQL, Framer Motion

### 2. MemeIQ - Social Media Platform
- **Layout**: Right content, left mobile mockup
- **Media Type**: Mobile (iPhone)
- **Focus**: Social platform, video support, real-time features
- **Technologies**: React Native, TypeScript, Firebase, GraphQL, Redux, FFmpeg

### 3. LockTalk - End-to-End Encrypted Messaging
- **Layout**: Left content, right laptop mockup
- **Media Type**: Laptop
- **Focus**: Security, real-time chat, encryption
- **Technologies**: React, Next.js, TypeScript, WebSocket, TweetNaCl.js, Node.js, PostgreSQL

### 4. JobSphere - AI-Powered Recruitment Dashboard
- **Layout**: Right content, left desktop mockup
- **Media Type**: Desktop
- **Focus**: Analytics, job management, applicant tracking
- **Technologies**: React, TypeScript, Recharts, Tailwind CSS, PostgreSQL, Node.js, Stripe

### 5. Charcoal Website Clone - Premium E-Commerce
- **Layout**: Left content, right desktop mockup
- **Media Type**: Desktop
- **Focus**: Product pages, shopping cart, checkout
- **Technologies**: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Stripe, Shopify

### 6. Forest Relic Hunt - Mobile Adventure Game
- **Layout**: Right content, left mobile mockup
- **Media Type**: Mobile (Android)
- **Focus**: Gaming, level progression, puzzles
- **Technologies**: React Native, TypeScript, Expo, Firebase, Pixel Art, Node.js, MongoDB

### 7. TalentBridge - Talent Connection Platform
- **Layout**: Left content, right diagram mockup
- **Media Type**: Diagram
- **Focus**: Workflow visualization, smart matching
- **Technologies**: React, TypeScript, D3.js, Tailwind CSS, Node.js, GraphQL, PostgreSQL

### 8. Typing Arena - Competitive Typing Platform
- **Layout**: Right content, left desktop mockup
- **Media Type**: Desktop
- **Focus**: Real-time competition, analytics, leaderboards
- **Technologies**: React, TypeScript, WebSocket, Recharts, Node.js, Redis, PostgreSQL, Tailwind CSS

## Customization Guide

### Adding a New Project

1. **Add to projects data** (`/lib/data/projects.ts`):
```typescript
{
  id: '9',
  title: 'Project Name',
  tagline: 'Short tagline',
  description: 'Full description',
  overview: 'Project overview',
  problemSolved: 'Problem statement',
  myRole: 'Your role description',
  image: '/projects/project-name.jpg',
  media: {
    type: 'mobile', // or 'laptop', 'desktop', 'tablet', 'image', 'video', 'gallery', 'diagram'
    placeholder: '📱',
    description: 'Media description'
  },
  technologies: ['React', 'TypeScript', '...'],
  features: [
    {
      icon: '🎯',
      title: 'Feature Name',
      description: 'Feature description'
    }
  ],
  tags: ['Tag1', 'Tag2'],
  links: {
    live: 'https://...',
    github: 'https://...',
    caseStudy: 'https://...'
  },
  layout: 'left', // 'left' or 'right'
  featured: true,
  year: 2024,
  category: 'Category'
}
```

2. **Update project images** (optional):
- Add project images to `/public/projects/`
- Update the `image` field with the correct path

### Customizing Device Mockups

Each project uses a specific media type for display:

- **`mobile`**: iPhone mockup with notch and home indicator
- **`laptop`**: MacBook-style laptop with stand
- **`desktop`**: Desktop browser mockup
- **`tablet`**: iPad-style tablet mockup
- **`image`**: Large image gallery with 4 item grid
- **`video`**: Video player placeholder
- **`gallery`**: Image gallery with carousel
- **`diagram`**: Workflow or connection diagram

To customize mockup appearance, edit `/components/projects/device-mockups.tsx`.

### Styling

**Color Scheme**:
- Primary: Blue (#3b82f6)
- Accent: Purple
- Background: Deep black (#0a0a0a)
- Text: White/Gray gradient

**Fonts**:
- Headings: Geist Sans (bold)
- Body: Geist Sans (regular)

**Spacing**:
- Large sections: 24-40 units (96-160px)
- Component gaps: 16-24 units (64-96px)
- Padding: 8px base unit

### Animations

All animations use Framer Motion with:
- Smooth fade-in on scroll
- Scale animations on hover
- Staggered children animations
- Performance-optimized transitions

Customize in component files:
- `project-card.tsx`: Main project animations
- `device-mockups.tsx`: Device mockup animations

## Performance

- Built with Next.js 16 for optimal performance
- Images optimized with Next.js Image component
- Lazy loaded mockups with Framer Motion
- Viewport-triggered animations reduce render cost

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Proper heading hierarchy

## Mobile Responsiveness

- Desktop (1024px+): Full 2-column layout
- Tablet (768px-1023px): Adapted layout with smaller mockups
- Mobile (320px-767px): Full-width stacked layout

Projects display in single column on mobile with mockups below text content.

## Future Enhancements

Potential improvements:

1. **Interactive Carousels**: Add image carousel for each project
2. **Video Integration**: Embed project demo videos
3. **Image Gallery**: Lightbox for project screenshots
4. **Sticky Mockups**: Parallax effects on scroll
5. **Stats Cards**: Add metrics like users, performance scores
6. **Filter/Sort**: Filter projects by category, year, technology
7. **Related Projects**: Show similar projects
8. **Live Previews**: Embed live project demos

## Troubleshooting

**Projects not showing:**
- Verify data in `/lib/data/projects.ts`
- Check that types are properly imported
- Ensure FeaturedProjectsSection is imported in page.tsx

**Mockups not rendering:**
- Check DeviceMockup component
- Verify media.type is valid
- Check for CSS class issues

**Performance issues:**
- Use Next.js Image component for project images
- Optimize images to < 100KB
- Consider lazy loading for many projects

## Support

For questions or issues:
1. Check the types in `/lib/types/index.ts`
2. Review existing projects in `/lib/data/projects.ts`
3. Inspect component implementations
4. Check browser console for errors
