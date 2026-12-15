import type { ReactNode } from 'react'
import { buttonClass, type ButtonVariant } from './buttonClass'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  icon?: ReactNode
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean
  download?: boolean
  className?: string
}

/** A neubrutalist button that is really a link. Renders nothing when href is ''. */
export function ButtonLink({ href, children, variant, icon, external, download, className }: ButtonLinkProps) {
  if (!href) return null
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      {icon}
      {children}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  )
}

interface SectionProps {
  id: string
  title: string
  intro?: string
  children: ReactNode
}

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 sm:mt-32">
      <h2
        id={`${id}-title`}
        className="text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.025em] sm:text-[2.875rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-[58ch]">{intro}</p>}
      <div className="mt-9">{children}</div>
    </section>
  )
}
