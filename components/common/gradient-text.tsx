import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GradientTextProps {
  children: ReactNode
  className?: string
  variant?: 'blue' | 'cyan' | 'accent'
}

export function GradientText({
  children,
  className,
  variant = 'blue',
}: GradientTextProps) {
  const variants = {
    blue: 'bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent',
    cyan: 'bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent',
    accent: 'bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent',
  }

  return (
    <span className={cn(variants[variant], className)}>
      {children}
    </span>
  )
}
