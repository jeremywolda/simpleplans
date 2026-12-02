import type { ComponentPropsWithoutRef } from 'react'

type DoodleVariant = 'star' | 'lightning' | 'arrow' | 'question' | 'emphasis' | 'sparkle'

interface DoodleProps extends ComponentPropsWithoutRef<'svg'> {
  variant: DoodleVariant
}

const doodlePaths: Record<DoodleVariant, string> = {
  star: 'M50 6 L62 36 L94 38 L69 59 L77 92 L49 74 L20 91 L29 58 L5 36 L37 33 Z',
  lightning: 'M55 5 L19 55 L45 55 L34 95 L84 39 L55 39 L68 5 Z',
  arrow: 'M9 82 C12 28 49 15 88 26 M65 6 L89 26 L65 46',
  question: 'M25 26 C23 2 76 1 77 29 C79 47 49 47 49 66 M49 86 L49 88',
  emphasis: 'M15 64 L29 88 M35 21 L49 82 M82 10 L67 82',
  sparkle: 'M50 4 Q55 43 96 50 Q55 55 50 96 Q44 55 4 50 Q44 44 50 4 Z',
}

function Doodle({ variant, className = '', ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none h-12 w-12 shrink-0 ${className}`}
      {...props}
      aria-hidden="true"
      focusable="false"
    >
      <path d={doodlePaths[variant]} />
    </svg>
  )
}

export default Doodle
