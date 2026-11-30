import type { ComponentPropsWithoutRef } from 'react'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary' | 'tertiary'
}

function Button({
  variant = 'primary',
  type = 'button',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center px-5 py-3 font-display font-bold uppercase cursor-pointer motion-safe:transition-all motion-safe:duration-150 disabled:opacity-50 disabled:cursor-not-allowed'

  const pressStyles =
    'enabled:hover:translate-x-0.5 enabled:hover:translate-y-0.5 enabled:hover:shadow-[2px_2px_0_var(--color-ink)] enabled:active:translate-x-1 enabled:active:translate-y-1 enabled:active:shadow-none'

  const variantStyles = {
    primary: `bg-lime text-ink border-2 border-ink shadow-brutal ${pressStyles}`,
    secondary: `bg-cream text-ink border-2 border-ink shadow-brutal ${pressStyles}`,
    tertiary:
      'bg-transparent text-ink underline underline-offset-4 enabled:hover:underline-offset-8',
  }

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
