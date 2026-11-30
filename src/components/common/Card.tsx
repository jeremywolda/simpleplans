import type { ComponentPropsWithoutRef } from 'react'

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  variant?: 'cream' | 'lime' | 'lavender' | 'coral' | 'golden'
}

function Card({ variant = 'cream', children, className = '', ...props }: CardProps) {
  const baseStyles = 'border-2 border-ink shadow-brutal p-6 text-ink'

  const variantStyles = {
    cream: 'bg-cream',
    lime: 'bg-lime',
    lavender: 'bg-lavender',
    coral: 'bg-coral',
    golden: 'bg-golden',
  }

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Card
