/**
 * Portfolio TypeScript Types
 * Scalable type definitions for all portfolio data
 */

export interface Profile {
  name: string
  title: string
  subtitle: string
  bio: string
  email: string
  phone?: string
  location: string
  resume?: string
  social: SocialLink[]
  image?: string
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface ProjectFeature {
  icon: string
  title: string
  description: string
}

export interface ProjectMedia {
  type: 'mobile' | 'laptop' | 'desktop' | 'tablet' | 'image' | 'video' | 'gallery' | 'diagram'
  placeholder: string
  description?: string
}

export interface Project {
  id: string
  title: string
  tagline?: string
  description: string
  shortDescription: string
  overview?: string
  problemSolved?: string
  myRole?: string
  image: string
  media?: ProjectMedia
  videoSrc?: string
  technologies?: string[]
  features?: ProjectFeature[]
  tags: string[]
  link?: string
  github?: string
  links?: {
    live?: string
    github?: string
    caseStudy?: string
  }
  layout?: 'left' | 'right' | 'full'
  featured: boolean
  year: number | string
  category: string
}

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  description: string
  startDate: string
  endDate?: string
  current: boolean
  location?: string
  tags: string[]
  companyUrl?: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface SectionContent {
  title: string
  subtitle?: string
  description?: string
}
