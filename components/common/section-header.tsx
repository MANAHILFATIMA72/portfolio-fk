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
    <div className={cn('mb-8 max-w-2xl', className)}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
        <span className="h-px w-6 bg-indigo-500" />
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {description && <p className="mt-2 text-base leading-relaxed text-slate-600 md:text-lg">{description}</p>}
    </div>
  )
}

/** Standard vertical rhythm for every section. */
export const sectionClass = 'relative scroll-mt-16 py-12 md:py-16'
