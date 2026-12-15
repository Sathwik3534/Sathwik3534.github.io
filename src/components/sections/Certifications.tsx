import type { ReactNode } from 'react'
import { certifications, sectionCopy } from '../../data/portfolio'
import { ArrowRightIcon, AwardIcon } from '../icons'
import { Section } from '../ui'

interface LinkCardProps {
  title: string
  subtitle: string
  href: string
  icon?: ReactNode
}

/**
 * A full-width row: title and subtitle on the left, arrow on the right.
 * With an empty href it renders as a plain card with no arrow.
 */
export function LinkCard({ title, subtitle, href, icon }: LinkCardProps) {
  const body = (
    <>
      <span className="flex min-w-0 items-center gap-4">
        {icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border-2 border-ink bg-clay-soft text-ink">
            {icon}
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-semibold text-ink [overflow-wrap:anywhere]">{title}</span>
          {subtitle && <span className="block text-[0.9rem] [overflow-wrap:anywhere]">{subtitle}</span>}
        </span>
      </span>
      {href && (
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper text-ink transition-colors group-hover:bg-clay"
        >
          <ArrowRightIcon width={17} height={17} />
        </span>
      )}
    </>
  )

  const classes = 'nb-card flex items-center justify-between gap-4 px-5 py-4'
  if (!href) return <div className={`nb-lift ${classes}`}>{body}</div>

  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={`group nb-lift nb-press ${classes}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {body}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  )
}

export function Certifications() {
  if (certifications.length === 0) return null
  const { title, intro } = sectionCopy.certifications

  return (
    <Section id="certifications" title={title} intro={intro}>
      <ul className="grid gap-4">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <LinkCard
              title={cert.title}
              subtitle={[cert.issuer, cert.year].filter(Boolean).join(', ')}
              href={cert.url}
              icon={<AwardIcon />}
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
