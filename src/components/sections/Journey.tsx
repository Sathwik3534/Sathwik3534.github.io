import { journey, sectionCopy } from '../../data/portfolio'
import { Section } from '../ui'

export function Journey() {
  if (journey.length === 0) return null
  const { title, intro } = sectionCopy.journey

  return (
    <Section id="journey" title={title} intro={intro}>
      <ol className="relative">
        {journey.map((step, i) => {
          const isLast = i === journey.length - 1
          return (
            <li key={step.title} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 sm:gap-x-7">
              {/* Dashed terracotta line connecting this marker to the next one. */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-12 bottom-1 left-[calc(1.375rem-1px)] border-l-2 border-dashed border-clay"
                />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 grid size-11 place-items-center rounded-full border-2 border-ink bg-ink font-display text-[1.15rem] font-semibold text-paper"
              >
                {i + 1}
              </span>
              <div className={isLast ? 'pb-1' : 'pb-11'}>
                <h3 className="pt-1.5 text-[1.45rem] leading-tight font-semibold tracking-[-0.015em]">{step.title}</h3>
                {step.when && <p className="mt-1 text-[0.88rem] font-medium text-clay-ink">{step.when}</p>}
                <p className="mt-2 max-w-[60ch] text-[0.98rem]">{step.body}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
