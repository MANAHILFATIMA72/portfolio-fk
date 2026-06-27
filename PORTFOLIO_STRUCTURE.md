# Portfolio Structure & Sections Guide

## Overview

This is a **premium, interactive portfolio** designed to feel like a product website rather than a traditional developer portfolio. It features smooth scrolling, premium animations, and a complete scrollable experience inspired by Vercel, Apple, Stripe, and Linear.

---

## Page Sections (In Order)

### 1. **Navbar** (`components/layout/navbar.tsx`)
- **Fixed sticky header** that transforms on scroll
- Glass morphism effect with transparency and blur
- Responsive mobile menu with hamburger navigation
- Quick links to all major sections
- CTA button ("Get in Touch")
- Logo that links to hero section
- Smooth animations and hover effects

**Key Features:**
- Sticky positioning with scroll detection
- Mobile hamburger menu
- Glassmorphic design
- Framer Motion animations
- Responsive breakpoints

---

### 2. **Hero Section** (`components/sections/hero.tsx`)
- **Full-screen landing introduction**
- Large, bold typography with gradient accent
- Animated status badge ("Open to opportunities")
- Professional bio/description
- Dual CTA buttons (View Work, Get in Touch)
- Social media links with animations
- Right-side visual placeholder for images
- Scroll indicator animation at bottom
- Background gradient blobs for visual interest

**Key Features:**
- Min-height: Full viewport
- Large spacing and generous padding
- Glassmorphic placeholder container
- Animated scroll indicator
- Background gradient effects
- Responsive 2-column layout

---

### 3. **About Section** (`components/sections/about.tsx`)
- **Professional story and background**
- Personal narrative split across two columns
- Key strengths highlighted with icons
- Highlight cards with:
  - Icon (emoji)
  - Title
  - Description
  - Hover animations
- Glassmorphic card design
- Staggered animations on scroll

**Key Features:**
- 2-column layout on desktop
- 4 highlight cards in grid
- Glassmorphic cards
- Icon animations
- Smooth scale transitions
- Key strengths bullet list

---

### 4. **Featured Projects Section** (`components/sections/featured-projects.tsx`)
- **Premium product showcases** (full-screen height each)
- Nearly full-viewport height per project
- Left side: Project details, descriptions, CTAs
- Right side: Large showcase area for:
  - Project images
  - Video mockups
  - Interactive demos
  - Image carousels
  - Mobile/desktop mockups
- Features per project:
  - Featured badge
  - Project title (large typography)
  - Subtitle
  - Full description
  - 3 CTAs: Live Demo, GitHub, Case Study
  - Tech stack tags
  - Carousel indicators
- Divider lines between projects
- Smooth scroll transitions
- Responsive mobile layout

**Key Features:**
- Min-height: Full viewport per project
- 2-column grid on desktop
- Single column on mobile
- Glassmorphic showcase containers
- Carousel indicator system
- Tech stack display
- CTA button layout
- Staggered animations

---

### 5. **Experience & Education Timeline** (`components/sections/experience.tsx`)
- **Premium timeline visualization**
- Vertical timeline with alternating cards (left/right on desktop)
- Gradient timeline line running through center
- Timeline dots at connection points
- Each entry shows:
  - Role title
  - Company name
  - Date range (with "Present" indicator for current)
  - Description
  - Skill tags
  - "Currently working here" badge if active
- Cards hover with scale and border color change
- Desktop: Alternating left-right layout
- Mobile: Stacked with left indicators
- Glassmorphic card design

**Key Features:**
- Vertical timeline layout
- Alternating card placement
- Gradient timeline line
- Timeline dots with hover effects
- Skill tags with hover animations
- "Currently working" pulse indicator
- Responsive breakpoints
- Glassmorphic cards

---

### 6. **Skills Section** (`components/sections/skills.tsx`)
- **Technical skills organized by category**
- Categories with divider lines
- Grid layout for skills (4 columns on desktop)
- Each skill in individual card:
  - Glassmorphic container
  - Text centered
  - Hover scale and border color
- Summary stats at bottom (3 columns):
  - Frontend experience
  - Design experience
  - Performance specialist
  - Each with icon and metric
- Responsive grid adjustments

**Key Features:**
- Category-based organization
- Skill cards in 4-column grid
- Glassmorphic design
- Hover animations
- Summary stats section
- Decorative divider lines
- Responsive layout

---

### 7. **Achievements Section** (`components/sections/achievements.tsx`)
- **Recognition and milestones**
- 2-column grid layout
- Achievement cards showing:
  - Icon/emoji
  - Title
  - Organization name
  - Date
  - Description
  - Glassmorphic design
- Card animations on hover
- Icon animations on hover
- Hover gradient overlay effect
- Responsive mobile layout

**Key Features:**
- 2-column grid on desktop
- Achievement cards
- Icon animations
- Scale and lift animations on hover
- Gradient overlay effect
- Glassmorphic styling

---

### 8. **GitHub Statistics Section** (`components/sections/github-stats.tsx`)
- **Open source and community metrics**
- 4 stat cards in grid:
  - Public Repositories
  - Total Contributions
  - Stars Received
  - Followers
- Each card shows:
  - Icon/emoji
  - Large value number
  - Label
  - Green trend indicator with pulse
- Cards hover with scale and lift
- Background gradient effects
- CTA button to GitHub profile
- Responsive grid layout

**Key Features:**
- 4-column grid on desktop
- Stat cards with icons
- Large typography for numbers
- Green trend indicators with pulse animation
- Hover scale and lift
- CTA button with hover effects
- Background gradients

---

### 9. **Contact Section** (`components/sections/contact.tsx`)
- **Premium contact engagement**
- Centered layout with large heading
- CTA badge at top
- Main call-to-action message
- 2-column contact options:
  - Email option with icon and email
  - Schedule call option with icon
- Large CTA buttons below
- Social media links section
- Glassmorphic cards
- Background gradient effect
- Hover animations throughout

**Key Features:**
- Centered text layout
- Contact option cards
- Email and calendar options
- Social media links grid
- Hover animations
- Glassmorphic design
- CTA buttons with scale effects

---

### 10. **Footer** (`components/layout/footer.tsx`)
- **Complete portfolio closure**
- CTA section at top (project callout)
- 4-column grid:
  - Brand/company info with copyright
  - Navigation links (first 3 sections)
  - Additional links (last 3 sections)
  - Social media links with icons
- Bottom divider line
- Copyright and tech stack info
- All elements have hover animations
- Glassmorphic social icons
- Responsive mobile stack

**Key Features:**
- CTA box with glassmorphic design
- 4-column footer grid
- Navigation links with hover effects
- Social media icons with animations
- Gradient divider line
- Copyright notice
- Tech stack attribution

---

## Design System

### Color Palette
- **Primary Background**: `#0a0a0a` (deep black)
- **Secondary Background**: `#121212` (slightly lighter black)
- **Accent**: `#3b82f6` (premium blue)
- **Text Primary**: `#ffffff` (white)
- **Text Secondary**: `#999999` (gray)
- **Borders**: `#ffffff` with opacity (glassmorphic)

### Typography
- **Font**: Geist Sans (Next.js native)
- **Headings**: Bold, large spacing
- **Body**: Regular weight, relaxed line-height (1.6)

### Glassmorphism
```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Spacing
- Based on 8px grid system
- Large spacing between sections (96px-160px)
- Padding inside containers (32px-64px)
- Generous gaps within grids (24px-32px)

### Animations
- **FadeIn**: Elements fade in with directional slide
- **ScaleIn**: Elements scale up with opacity fade
- **StaggerContainer**: Staggered children animations
- **Hover Effects**: Scale, translate, color changes
- **Scroll Indicators**: Pulse and float animations

---

## Component Hierarchy

```
MainLayout
├── Navbar (sticky)
├── HeroSection
├── AboutSection
├── FeaturedProjectsSection
├── ExperienceSection
├── SkillsSection
├── AchievementsSection
├── GitHubStatsSection
├── ContactSection
└── Footer (sticky)
```

---

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (full-width, stacked layout)
- **Tablet**: 768px - 1024px (2-column grids)
- **Desktop**: > 1024px (full multi-column layouts)

### Mobile Considerations
- Stack all multi-column layouts
- Larger touch targets
- Simplified animations
- Full-width containers
- Hamburger navigation

---

## Data Architecture

All portfolio content is managed in `/lib/data/profile.ts`:

```typescript
export const profileData = {
  name: string
  title: string
  bio: string
  subtitle: string
  email: string
  social: Array<{
    label: string
    url: string
    icon: string
  }>
}

export const experienceData: Array<{
  id: number
  role: string
  company: string
  description: string
  tags: string[]
  startDate: string
  endDate: string
  current: boolean
}>

export const skillsData: Array<{
  category: string
  items: string[]
}>
```

---

## Performance Optimizations

- **Static Generation**: All sections pre-rendered
- **Code Splitting**: Component-based structure
- **Lazy Loading**: Images load on demand
- **Motion Optimization**: Hardware-accelerated animations
- **SEO Ready**: Semantic HTML, proper heading hierarchy

---

## Customization Guide

### To Update Content
1. Edit `/lib/data/profile.ts`
2. Changes reflect across all sections automatically

### To Add Projects
1. Modify `FeaturedProjectsSection` to fetch project data
2. Add project images to `/public/projects/`
3. Update project showcase placeholders

### To Change Colors
1. Update design tokens in `app/globals.css`
2. All components use CSS variables

### To Modify Animations
1. Update motion components in `components/motion/`
2. Adjust delay and duration values
3. Change viewport margin for trigger points

---

## Next Steps

1. **Add Real Content**: Update `/lib/data/profile.ts`
2. **Upload Images**: Add project showcases to `/public/`
3. **Customize Colors**: Modify design tokens in globals.css
4. **Deploy**: Push to GitHub and deploy on Vercel
5. **Domain**: Connect custom domain in Vercel dashboard

---

## Technologies Used

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Font**: Geist (Next.js native)
- **Build**: Turbopack (default in Next.js 16)

The portfolio is production-ready and optimized for performance, accessibility, and user experience.
