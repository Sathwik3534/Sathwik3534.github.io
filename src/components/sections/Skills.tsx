import { sectionCopy, skills, type SkillGroup } from '../../data/portfolio'
import { CheckIcon } from '../icons'
import { Section } from '../ui'

/** Split groups into two columns of similar height, keeping their order. */
function splitIntoColumns(groups: SkillGroup[]): [SkillGroup[], SkillGroup[]] {
  const total = groups.reduce((sum, g) => sum + g.items.length + 2, 0)
  const left: SkillGroup[] = []
  let height = 0
  for (const group of groups) {
    if (height >= total / 2) break
    left.push(group)
    height += group.items.length + 2
  }
  return [left, groups.slice(left.length)]
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="nb-card nb-lift p-6">
      <h3 className="text-[1.45rem] leading-tight font-semibold tracking-[-0.015em]">{group.title}</h3>
      <ul className="mt-4 grid gap-y-1.5 text-[0.97rem]">
        {group.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckIcon className="mt-[0.3em] shrink-0 text-teal" width={16} height={16} />
            <span className="text-ink/85">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function Skills() {
  if (skills.length === 0) return null
  const { title, intro } = sectionCopy.skills
  const columns = splitIntoColumns(skills)

  return (
    <Section id="skills" title={title} intro={intro}>
      <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-6">
        {columns.map((column, i) => (
          <div key={i} className="flex flex-col gap-5 sm:gap-6">
            {column.map((group) => (
              <SkillCard key={group.title} group={group} />
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}
