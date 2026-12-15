import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from 'lucide-react'
import MaskReveal from '@/components/animations/MaskReveal.jsx'
import Badge from '@/components/ui/Badge.jsx'
import ProductMockup from '@/features/products/ProductMockup.jsx'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

/** Large, editorial case-study row: preview on one side, summary on the other. */
export default function CaseStudyPreview({ study, reverse = false, headingLevel = 'h3' }) {
  const Heading = headingLevel
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Link
        to={paths.caseStudy(study.slug)}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="View"
        className={cn('group block lg:col-span-7', reverse && 'lg:order-2')}
      >
        <MaskReveal className="overflow-hidden rounded-[1.75rem]">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-70"
              style={{
                background: `radial-gradient(80% 70% at 80% 10%, ${study.accent}33, transparent 70%)`,
              }}
            />
            <div className="relative transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.015]">
              <ProductMockup variant={study.mockups[0]} />
            </div>
          </div>
        </MaskReveal>
      </Link>

      <div className={cn('lg:col-span-5', reverse && 'lg:order-1')}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="demo">Demo project</Badge>
          <Badge>{study.industry}</Badge>
        </div>
        <Heading className="mt-5 text-h3 font-semibold">
          <Link to={paths.caseStudy(study.slug)} className="hover:text-accent">
            {study.name}
          </Link>
        </Heading>
        <p className="mt-3 text-lead text-muted">{study.tagline}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
          {study.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <Link
          to={paths.caseStudy(study.slug)}
          className="group mt-8 inline-flex items-center gap-2 font-medium"
        >
          Read the case study
          <span className="sr-only">: {study.name}</span>
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  )
}
