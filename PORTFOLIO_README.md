# Premium Personal Portfolio

A world-class personal portfolio built with Next.js 16, React, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion. Inspired by Vercel, Apple, Stripe, and Linear.

## Features

✨ **Premium Design System**
- Dark theme with glassmorphism effects
- Large spacing and modern typography (Geist Sans)
- Smooth scroll behavior and subtle animations
- Blue accent color (#3b82f6) with white text

🎨 **Reusable Components**
- Motion components (FadeIn, StaggerContainer, StaggerItem, ScaleIn)
- Common UI components (Container, SectionHeader, GradientText)
- Layout components (Navbar with mobile menu, Footer)
- Section components (Hero, About, Featured Projects, Experience, Skills, Contact)

📱 **Fully Responsive**
- Mobile-first design
- Responsive typography and spacing
- Mobile hamburger menu with smooth animations

♿ **Accessibility**
- Semantic HTML structure
- ARIA labels and roles
- Proper heading hierarchy
- Accessible color contrast

🚀 **SEO Ready**
- Metadata configuration
- Open Graph support
- Semantic structure
- Dynamic title and description

📊 **Scalable Architecture**
- Centralized data management in `/lib/data/`
- TypeScript types in `/lib/types/`
- Zero hardcoding - all content managed via data files
- Easy to extend and customize

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx           # Main portfolio page
│   ├── layout.tsx         # Root layout with fonts and metadata
│   └── globals.css        # Global styles and design tokens
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx     # Sticky navbar with mobile menu
│   │   ├── footer.tsx     # Footer with navigation and social links
│   │   └── main-layout.tsx # Main layout wrapper with background
│   │
│   ├── common/
│   │   ├── container.tsx  # Responsive container component
│   │   ├── section-header.tsx # Section title and description
│   │   └── gradient-text.tsx  # Gradient text component
│   │
│   ├── motion/
│   │   └── index.tsx      # Framer Motion animation wrappers
│   │                       # FadeIn, StaggerContainer, StaggerItem, ScaleIn
│   │
│   └── sections/
│       ├── hero.tsx                # Hero section with CTA
│       ├── about.tsx               # About section
│       ├── featured-projects.tsx   # Featured projects grid
│       ├── experience.tsx          # Work experience timeline
│       ├── skills.tsx              # Skills and tools
│       └── contact.tsx             # Contact CTA
│
├── lib/
│   ├── data/
│   │   └── profile.ts     # All portfolio data (profile, experience, skills, projects)
│   │
│   ├── types/
│   │   └── index.ts       # TypeScript interfaces for portfolio data
│   │
│   └── utils.ts           # Utility functions (cn for classNames)
│
├── public/                # Static assets
│
└── package.json          # Dependencies and scripts
```

## Customization Guide

### 1. Update Profile Data

Edit `/lib/data/profile.ts` to customize your portfolio:

```typescript
export const profileData: Profile = {
  name: 'Your Name',
  title: 'Your Professional Title',
  subtitle: 'Your professional mission',
  bio: 'Your bio...',
  email: 'your@email.com',
  location: 'Your City, Country',
  social: [
    { label: 'GitHub', url: 'https://github.com/yourprofile', icon: 'github' },
    // Add more social links
  ],
}
```

### 2. Add Experience Entries

Add your work experience in `/lib/data/profile.ts`:

```typescript
export const experienceData: ExperienceEntry[] = [
  {
    id: '1',
    role: 'Your Job Title',
    company: 'Company Name',
    description: 'What you did...',
    startDate: '2024-01',
    current: true,
    location: 'City, Country',
    tags: ['Tag1', 'Tag2', 'Tag3'],
    companyUrl: 'https://company.com',
  },
  // Add more experiences
]
```

### 3. Update Skills

Customize your skills in `/lib/data/profile.ts`:

```typescript
export const skillsData: Skill[] = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Design',
    items: ['Figma', 'Prototyping', 'Design Systems', 'UX/UI'],
  },
  // Add more skill categories
]
```

### 4. Add Featured Projects

Update featured projects in `/lib/data/profile.ts`:

```typescript
export const featuredProjects: Project[] = [
  {
    id: '1',
    title: 'Project Title',
    shortDescription: 'Short description',
    description: 'Detailed description...',
    image: '/projects/project1.jpg',
    tags: ['React', 'TypeScript', 'Next.js'],
    link: 'https://project.com',
    github: 'https://github.com/yourrepo',
    featured: true,
    year: 2024,
    category: 'Full Stack',
  },
  // Add more projects
]
```

### 5. Customize Theme Colors

Edit `/app/globals.css` to change the color scheme:

```css
:root {
  --background: #0a0a0a;      /* Deep black */
  --foreground: #ffffff;       /* White text */
  --card: #121212;             /* Slightly elevated black */
  --muted: #333333;            /* Muted gray */
  --accent: #3b82f6;           /* Blue accent */
  /* ... other colors ... */
}
```

Available color tokens:
- `--background` - Main background
- `--foreground` - Main text color
- `--card` - Card backgrounds
- `--muted` - Muted text
- `--accent` - Primary accent color
- `--border` - Border colors

### 6. Update Navigation Items

Edit `/components/layout/navbar.tsx` to modify navigation:

```typescript
const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
```

### 7. Customize Typography

Edit `/app/layout.tsx` to use different fonts:

```typescript
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ variable: '--font-geist-sans', subsets: ['latin'] })
```

### 8. Add Project Images

Generate or upload project images to `/public/projects/` and reference them in the project data.

### 9. Customize Email Subject

Edit `/components/sections/contact.tsx` to set your email address and contact method.

## Design System

### Colors

The portfolio uses a carefully curated color palette:

- **Primary**: White (#ffffff) - Used for main text and CTAs
- **Background**: Deep Black (#0a0a0a) - Main background
- **Accent**: Blue (#3b82f6) - Highlights and CTAs
- **Secondary**: Dark Grays (#1f1f1f, #333333) - Cards and borders

### Typography

- **Font Family**: Geist Sans (with fallbacks)
- **Headings**: 4xl-7xl, bold, tracking-tight
- **Body**: lg-base, gray-300 or gray-400
- **Small**: sm, gray-500 or gray-600

### Spacing

The portfolio uses a consistent 8px-based spacing scale:
- `p-4` / `px-6` - Padding
- `gap-4` / `gap-6` - Content gaps
- `py-24` / `py-32` - Section spacing

### Animations

All animations use Framer Motion with subtle easing:
- **FadeIn**: Fade in with upward slide (from design inspiration)
- **StaggerContainer**: Stagger child animations
- **ScaleIn**: Scale and fade animations
- **Hover Effects**: Smooth scale and color transitions

## Data Flow

```
/lib/data/profile.ts (Single Source of Truth)
    ↓
/components/sections/* (Consumer Components)
    ↓
User sees updated content (no page.tsx changes needed)
```

## Adding New Sections

To add a new section:

1. Create a new file in `/components/sections/your-section.tsx`
2. Import data types from `/lib/types/`
3. Use motion components for animations
4. Import and add to `/app/page.tsx`

Example:

```tsx
import { Container } from '@/components/common/container'
import { SectionHeader } from '@/components/common/section-header'
import { FadeIn } from '@/components/motion'

export function YourSection() {
  return (
    <section id="your-section" className="relative py-24 md:py-32">
      <Container>
        <FadeIn>
          <SectionHeader
            subtitle="Section Tag"
            title="Section Title"
            description="Section description"
          />
        </FadeIn>
      </Container>
    </section>
  )
}
```

## Performance

- ✅ Optimized images (use Next.js Image component)
- ✅ Minimal JavaScript
- ✅ CSS animations (GPU-accelerated)
- ✅ Lazy loading with Framer Motion's `whileInView`
- ✅ Responsive typography (scales with viewport)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+

## Deployment

Deploy to Vercel with one click:

```bash
npm run build
vercel deploy
```

Or deploy your fork:

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically on push

## Environment Setup

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Accessibility

The portfolio follows WCAG 2.1 guidelines:

- ✅ Semantic HTML structure
- ✅ ARIA labels for interactive elements
- ✅ Proper color contrast (WCAG AAA)
- ✅ Keyboard navigation support
- ✅ Screen reader friendly

## SEO

- ✅ Meta tags and descriptions
- ✅ Open Graph support
- ✅ Dynamic metadata
- ✅ Semantic HTML structure
- ✅ Mobile responsive
- ✅ Fast loading (Core Web Vitals optimized)

## Future Enhancements

- [ ] Add blog section with MDX support
- [ ] Integrate with CMS for dynamic content
- [ ] Add newsletter signup
- [ ] Dark/Light mode toggle
- [ ] Testimonials section
- [ ] Case studies with detailed breakdowns
- [ ] Interactive demo projects
- [ ] Search functionality

## License

This portfolio is open source and available under the MIT License.

## Support

For issues or questions, refer to the component documentation in the codebase.

---

**Built with ❤️ using Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion**
