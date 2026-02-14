import clsx from 'clsx'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hoverable?: boolean
}

export default function Card({ children, className = '', onClick, hoverable = false }: CardProps) {
  const Component = onClick ? 'button' : 'div'
  return (
    <Component
      className={clsx(
        'rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-left w-full',
        hoverable && 'hover:border-[var(--color-primary)] hover:shadow-sm transition-all cursor-pointer',
        onClick && 'hover:border-[var(--color-primary)] hover:shadow-sm transition-all cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}
