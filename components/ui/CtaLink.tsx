import Link from 'next/link'
import type { ReactNode } from 'react'

interface CtaLinkProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark' | 'text'
  size?: 'default' | 'small' | 'large'
  className?: string
  external?: boolean
  onClick?: () => void
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  external = false,
  onClick,
}: CtaLinkProps) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim()

  if (!external && href.startsWith('/')) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        <span>{children}</span>
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={classes}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={onClick}
    >
      <span>{children}</span>
    </a>
  )
}
