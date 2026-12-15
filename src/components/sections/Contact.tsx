import { profile, sectionCopy } from '../../data/portfolio'
import { ContactForm } from '../ContactForm'
import { MailIcon } from '../icons'
import { ButtonLink, Section } from '../ui'

export function Contact() {
  const { title, intro } = sectionCopy.contact

  return (
    <Section id="contact" title={title} intro={intro}>
      <ContactForm />

      {profile.email && (
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="font-medium text-ink">Prefer email?</p>
          <ButtonLink href={`mailto:${profile.email}`} icon={<MailIcon />}>
            Email me
          </ButtonLink>
          <a
            href={`mailto:${profile.email}`}
            className="text-[0.95rem] font-medium text-clay-ink underline decoration-[1.5px] underline-offset-4 [overflow-wrap:anywhere] hover:text-ink"
          >
            {profile.email}
          </a>
        </div>
      )}
    </Section>
  )
}
