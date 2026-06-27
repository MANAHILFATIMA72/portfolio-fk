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
  location: string
  social: SocialLink[]
  image?: string
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface Project {
  id: string
  title: string
  description: string
  shortDescription: string
  image: string
  tags: string[]
  link?: string
  github?: string
  featured: boolean
  year: number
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
