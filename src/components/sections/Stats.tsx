import { stats } from '../../data/portfolio'

export function Stats() {
  if (stats.length === 0) return null

  return (
    <section aria-label="At a glance" className="mt-16 sm:mt-20">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
        {stats.map((stat) => {
          // Short values (numbers) get the big treatment; phrases step down so they fit.
          const isShort = stat.value.length <= 4
          return (
            <li key={stat.label} className="nb-card nb-lift flex flex-col justify-between gap-3 px-4 py-5 sm:px-5">
              <span
                className={`font-display font-bold tracking-[-0.03em] text-ink ${
                  isShort
                    ? 'text-[2.75rem] leading-[0.95] sm:text-[3.25rem]'
                    : 'text-[1.55rem] leading-[1.08] text-balance sm:text-[1.7rem]'
                }`}
              >
                {stat.value}
              </span>
              <span className="text-[0.9rem] leading-snug">{stat.label}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
