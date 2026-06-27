import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: ReactNode
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('space-y-6', className)}>
      <div className="space-y-2">
        {subtitle && (
          <p className="text-sm font-medium text-blue-400 uppercase tracking-widest">
            {subtitle}
          </p>
        )}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-lg text-gray-400 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
