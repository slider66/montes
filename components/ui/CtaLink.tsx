import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons'

interface CtaLinkProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark' | 'text'
  size?: 'default' | 'small' | 'large'
  className?: string
  external?: boolean
  arrow?: 'right' | 'up' | 'none'
  onClick?: () => void
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  external = false,
  arrow = 'right',
  onClick,
}: CtaLinkProps) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim()
  const icon = arrow === 'up'
    ? <ArrowUpRightIcon className="btn-icon" />
    : arrow === 'right'
      ? <ArrowRightIcon className="btn-icon" />
      : null

  if (!external && href.startsWith('/')) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        <span>{children}</span>
        {icon}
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
      {icon}
    </a>
  )
}
