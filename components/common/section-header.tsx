import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: ReactNode
  className?: string
}

/** One header style for every section, so spacing stays consistent. */
export function SectionHeader({ eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 md:mb-12 max-w-2xl', className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">{eyebrow}</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-white">{title}</h2>
      {description && <p className="mt-3 text-base md:text-lg text-gray-400 leading-relaxed">{description}</p>}
    </div>
  )
}

/** Standard vertical rhythm for every section. */
export const sectionClass = 'relative scroll-mt-16 py-20 md:py-24'
