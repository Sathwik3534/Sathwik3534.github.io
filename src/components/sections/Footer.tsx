import { footer, profile } from '../../data/portfolio'

const year = new Date().getFullYear()

export function Footer() {
  const links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ].filter((link) => link.href)

  return (
    <footer className="mt-24 border-t-2 border-dashed border-ink/25 py-8 text-[0.9rem] sm:mt-32">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p>
          {footer.credit}, {year}
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-ink/30 decoration-[1.5px] underline-offset-4 hover:decoration-clay"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="font-medium text-ink underline decoration-ink/30 decoration-[1.5px] underline-offset-4 hover:decoration-clay">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
