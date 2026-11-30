import type { ComponentPropsWithoutRef } from 'react'

interface PageContainerProps extends ComponentPropsWithoutRef<'div'> {
  size?: 'narrow' | 'default' | 'wide'
}

function PageContainer({
  size = 'default',
  children,
  className = '',
  ...props
}: PageContainerProps) {
  const baseStyles = 'mx-auto w-full px-4 sm:px-6 lg:px-8'

  const sizeStyles = {
    narrow: 'max-w-3xl',
    default: 'max-w-5xl',
    wide: 'max-w-7xl',
  }

  return (
    <div className={`${baseStyles} ${sizeStyles[size]} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default PageContainer
