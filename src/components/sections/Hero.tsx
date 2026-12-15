import { profile } from '../../data/portfolio'
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../icons'
import { ButtonLink } from '../ui'

export interface NavItem {
  id: string
  label: string
}

export function Hero({ nav }: { nav: NavItem[] }) {
  const { badge, headline, name, intro, github, linkedin, resume } = profile

  return (
    <header className="pt-14 sm:pt-24">
      <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-dashed border-ink bg-paper/70 px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase sm:text-xs">
        <span className="size-2 rounded-full bg-teal" aria-hidden="true" />
        {badge}
      </p>

      <p className="mt-9 font-display text-[1.35rem] font-medium text-ink sm:text-[1.6rem]">
        Hi, I&rsquo;m {name}.
      </p>

      <h1 className="mt-2 text-[clamp(2.6rem,8.6vw,5.35rem)] leading-[0.98] font-bold tracking-[-0.04em]">
        {headline.before} <span className="highlight">{headline.highlight}</span> {headline.after}
      </h1>

      <p className="mt-7 max-w-[58ch] text-[1.0625rem] sm:text-[1.125rem]">{intro}</p>

      <div className="mt-9 flex flex-wrap gap-3.5">
        <ButtonLink href={github} external icon={<GitHubIcon />}>
          GitHub
        </ButtonLink>
        <ButtonLink href={linkedin} external icon={<LinkedInIcon />}>
          LinkedIn
        </ButtonLink>
        <ButtonLink href={resume} external icon={<FileIcon />}>
          Resume
        </ButtonLink>
        <ButtonLink href="#contact" variant="primary" icon={<MailIcon />}>
          Contact
        </ButtonLink>
      </div>

      {nav.length > 0 && (
        <nav aria-label="Sections" className="mt-10">
          <ul className="flex flex-wrap gap-2.5">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nb-chip nb-lift nb-press inline-block px-4 py-1.5 text-[0.9rem] font-medium text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
