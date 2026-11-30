import type { ReactNode } from 'react'

interface AccordionProps {
  title: string
  children: ReactNode
  variant?: 'cream' | 'lime' | 'lavender' | 'coral' | 'golden'
  defaultOpen?: boolean
  className?: string
}

function Accordion({
  title,
  children,
  variant = 'lavender',
  defaultOpen = false,
  className = '',
}: AccordionProps) {
  const variantStyles = {
    cream: 'bg-cream',
    lime: 'bg-lime',
    lavender: 'bg-lavender',
    coral: 'bg-coral',
    golden: 'bg-golden',
  }

  return (
    <details
      open={defaultOpen}
      className={`group border-2 border-ink shadow-brutal text-ink ${variantStyles[variant]} ${className}`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-display font-bold [&::-webkit-details-marker]:hidden">
        <span>{title}</span>

        <span aria-hidden="true" className="shrink-0 text-2xl group-open:hidden">
          +
        </span>

        <span aria-hidden="true" className="hidden shrink-0 text-2xl group-open:inline">
          −
        </span>
      </summary>

      <div className="border-t-2 border-ink bg-cream p-4">{children}</div>
    </details>
  )
}

export default Accordion
