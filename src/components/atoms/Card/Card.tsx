import { ReactNode, HTMLAttributes } from 'react'
import './Card.css'

/**
 * Card Atom Component
 * UI Layer - Pure presentational component
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: 'none' | 'small' | 'medium' | 'large'
}

export function Card({ children, padding = 'medium', className = '', ...props }: CardProps) {
  const classes = [
    'card',
    `card--padding-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

