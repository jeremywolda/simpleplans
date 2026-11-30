import type { ComponentPropsWithoutRef } from 'react'

interface CalloutProps extends ComponentPropsWithoutRef<'div'> {
  variant?: 'tip' | 'info' | 'error'
  title?: string
}

function Callout({ variant = 'info', title, children, className = '', ...props }: CalloutProps) {
  const baseStyles = 'border-2 border-ink p-4 text-ink space-y-2'

  const variants = {
    tip: {
      styles: 'bg-golden',
      icon: '★',
      title: 'Good to know.',
    },
    info: {
      styles: 'bg-lavender',
      icon: 'ⓘ',
      title: 'A little fine print.',
    },
    error: {
      styles: 'bg-coral',
      icon: '!',
      title: "Something doesn't add up.",
    },
  }

  const config = variants[variant]

  return (
    <div
      className={`${baseStyles} ${config.styles} ${className}`}
      role={variant === 'error' ? 'alert' : undefined}
      {...props}
    >
      <div className="flex items-center gap-2 font-display font-bold uppercase">
        <span aria-hidden="true">{config.icon}</span>
        <span>{title ?? config.title}</span>
      </div>

      <div>{children}</div>
    </div>
  )
}

export default Callout
