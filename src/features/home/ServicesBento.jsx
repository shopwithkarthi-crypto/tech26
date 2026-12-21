import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import ServiceVisual from '@/features/services/ServiceVisual.jsx'
import { bentoOrder, getService } from '@/data/services.js'
import { paths } from '@/routes/paths.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { cn } from '@/utils/cn.js'

const spans = {
  feature: 'sm:col-span-2 lg:row-span-2',
  tall: 'sm:row-span-2',
  wide: 'sm:col-span-2',
  small: '',
}

function BentoCard({ service }) {
  const ref = useRef(null)
  const large = service.bento !== 'small'
  // Small cards wait for a hover. Touch screens have none, so there every
  // card plays while it is on screen.
  const touch = useMediaQuery('(hover: none), (pointer: coarse)')
  const inView = useInView(ref, { amount: 0.45, once: !touch })

  // A soft glow follows the pointer across the card.
  const trackPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <li
      ref={ref}
      className={cn('group', spans[service.bento], (large || touch) && inView && 'is-inview')}
    >
      <Link
        to={paths.service(service.slug)}
        onPointerMove={trackPointer}
        data-cursor="Explore"
        aria-label={`${service.title}: learn more`}
        className="relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong md:p-7"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),var(--c-glow),transparent_65%)]"
        />
        <div className="relative flex items-start justify-between">
          <span className="font-mono text-xs text-faint">{service.letter}</span>
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-5 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
          />
        </div>
        <div
          className={cn(
            'relative my-6 flex-1',
            service.bento === 'feature' ? 'min-h-[13rem]' : 'min-h-[7.5rem]',
          )}
        >
          <ServiceVisual variant={service.visual} />
        </div>
        <div className="relative">
          <h3
            className={cn(
              'font-semibold tracking-[-0.025em]',
              service.bento === 'feature' ? 'text-h3' : 'text-xl',
            )}
          >
            {service.title}
          </h3>
          <p className="mt-2 max-w-[42ch] text-sm text-muted">{service.short}</p>
          <span aria-hidden="true" className="mt-5 inline-flex text-sm font-medium text-fg">
            Learn more
          </span>
        </div>
      </Link>
    </li>
  )
}

export default function ServicesBento() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="services-title"
          title="One Partner. Complete Technology Solutions."
          lede="Twelve capabilities, one accountable team. Each service carries its letter in the Tech26 alphabet."
          link={{ to: paths.services, label: 'View all services' }}
        />
        <ul className="mt-16 grid grid-flow-dense gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:auto-rows-[minmax(18rem,auto)]">
          {bentoOrder.map((slug) => {
            const service = getService(slug)
            return <BentoCard key={slug} service={service} />
          })}
        </ul>
      </div>
    </section>
  )
}
