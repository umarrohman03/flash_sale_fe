import './Spinner.css'

/**
 * Spinner Atom Component
 * UI Layer - Loading indicator
 */
export interface SpinnerProps {
  size?: 'small' | 'medium' | 'large'
  className?: string
}

export function Spinner({ size = 'medium', className = '' }: SpinnerProps) {
  const classes = [
    'spinner',
    `spinner--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes} aria-label="Loading" />
}

