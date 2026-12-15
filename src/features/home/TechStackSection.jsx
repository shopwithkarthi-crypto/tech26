import Marquee from '@/components/animations/Marquee.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import { allTechnologies, techCategories } from '@/data/technologies.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

const half = Math.ceil(allTechnologies.length / 2)
const rows = [allTechnologies.slice(0, half), allTechnologies.slice(half)]

export function TechMarquee({ className }) {
  return (
    <div className={cn('space-y-3', className)} aria-hidden="true">
      {rows.map((row, rowIndex) => (
        <Marquee key={rowIndex} reverse={rowIndex === 1} duration={rowIndex === 0 ? 60 : 70}>
          {row.map((name, index) => (
            <span
              key={name}
              className={cn(
                'mx-5 whitespace-nowrap font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]',
                (index + rowIndex) % 2 === 0 ? 'text-fg/90' : 'text-outline',
              )}
            >
              {name}
            </span>
          ))}
        </Marquee>
      ))}
    </div>
  )
}

export function TechGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {techCategories.map((category) => (
        <div key={category.id} className="bg-bg p-7">
          <h3 className="text-lg font-semibold tracking-[-0.02em]">{category.name}</h3>
          <p className="mt-1.5 text-sm text-muted">{category.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {category.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm transition-colors hover:border-accent/60 hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function TechStackSection() {
  return (
    <section aria-labelledby="tech-title" className="section-y relative overflow-hidden">
      <div className="shell">
        <SectionHeading
          id="tech-title"
          title="Powered by the Right Technology."
          lede="We choose proven tools for each layer and keep the stack as simple as the problem allows."
          link={{ to: paths.technologies, label: 'Our full stack' }}
        />
      </div>
      <TechMarquee className="my-16 lg:my-20" />
      <div className="shell">
        <TechGrid />
      </div>
    </section>
  )
}
