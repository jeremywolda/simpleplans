interface LogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

function Logo({ variant = 'light', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-ink' : 'text-cream'

  return (
    <span
      className={`inline-flex items-center gap-1 font-display text-3xl font-bold tracking-tighter ${textColor} ${className}`}
    >
      SimplePlans
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true" focusable="false">
        <path
          d="M8 2 H16 V8 H22 V16 H16 V22 H8 V16 H2 V8 H8 Z"
          className="fill-lavender"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export default Logo
