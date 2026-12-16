/**
 * Portfolio TypeScript Types
 */

export interface SocialLink {
  label: string
  url: string
  icon: 'github' | 'linkedin' | 'mail' | 'whatsapp'
}

export interface ResumeFile {
  label: string
  url: string
}

export interface Profile {
  name: string
  title: string
  bio: string
  email: string
  phone: string
  whatsapp: string
  location: string
  github: string
  linkedin: string
  resumes: ResumeFile[]
  social: SocialLink[]
  highlights: { value: string; label: string }[]
}

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  product?: string
  period: string
  location: string
  summary: string
  highlights: string[]
  tech: string[]
  link?: { label: string; url: string }
}

export type ProjectCategory = 'game' | 'web' | 'mobile'

export interface Project {
  id: string
  title: string
  tagline: string
  category: ProjectCategory
  role: string
  year?: string
  /** Emoji shown on the card cover when there is no image or video */
  icon: string
  highlights: string[]
  tech: string[]
  links: {
    live?: string
    playStore?: string
    github?: string
  }
  /** Optional cover media, served from /public */
  media?: {
    image?: string
    video?: string
  }
  /** Shows a "Shipped" badge for released work */
  shipped?: boolean
}
