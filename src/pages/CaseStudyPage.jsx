import { Link, useParams } from 'react-router-dom'
import { ArrowRightIcon, CheckIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import MaskReveal from '@/components/animations/MaskReveal.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import Badge from '@/components/ui/Badge.jsx'
import ProductMockup from '@/features/products/ProductMockup.jsx'
import { caseStudies, getCaseStudy } from '@/data/caseStudies.js'
import { caseStudyMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { NotFoundView } from './NotFoundPage.jsx'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)
  if (!study) return <NotFoundView />

  const index = caseStudies.findIndex((item) => item.slug === study.slug)
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <>
      <Seo {...caseStudyMeta(study)} />
      <PageHero
        title={study.name}
        lede={study.tagline}
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Portfolio', to: paths.portfolio },
          { label: study.name, to: paths.caseStudy(study.slug) },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {study.isDemo ? <Badge tone="demo">Demo project</Badge> : null}
          <Badge>{study.industry}</Badge>
        </div>
      </PageHero>

      <section aria-label="Project preview" className="pb-20">
        <div className="shell">
          <MaskReveal className="overflow-hidden rounded-[2rem]">
            <div
              className="relative rounded-[2rem] border border-line bg-surface p-5 sm:p-12 lg:p-20"
              style={{
                background: `radial-gradient(70% 60% at 85% 0%, ${study.accent}33, transparent 70%), var(--c-surface)`,
              }}
            >
              <div
                role="img"
                aria-label={`Illustrative interface for ${study.name}`}
                className="mx-auto max-w-4xl"
              >
                <ProductMockup variant={study.mockups[0]} />
              </div>
            </div>
          </MaskReveal>
          <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted">Industry</dt>
              <dd className="mt-1 font-medium">{study.industry}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Project type</dt>
              <dd className="mt-1 font-medium">
                {study.isDemo ? 'Demo concept' : 'Client project'}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Technology</dt>
              <dd className="mt-1 font-medium">{study.stack.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-label="Challenge and solution" className="section-y border-t border-line">
        <div className="shell grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="text-h3 font-semibold">The challenge</h2>
            <p className="mt-5 text-lead text-muted">{study.challenge}</p>
          </div>
          <div>
            <h2 className="text-h3 font-semibold">The proposed solution</h2>
            <p className="mt-5 text-lead text-muted">{study.solution}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-title" className="section-y border-t border-line">
        <div className="shell">
          <h2 id="features-title" className="text-h3 font-semibold">
            Key features
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {study.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 rounded-2xl border border-line bg-surface p-5"
              >
                <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {study.mockups.map((variant) => (
              <MaskReveal key={variant} className="rounded-[1.5rem]">
                <div
                  role="img"
                  aria-label={`Illustrative screen for ${study.name}`}
                  className="rounded-[1.5rem] border border-line bg-surface p-5 sm:p-8"
                >
                  <ProductMockup variant={variant} />
                </div>
              </MaskReveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="outcomes-title" className="section-y border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="outcomes-title" className="text-h3 font-semibold">
              {study.isDemo ? 'Intended outcomes' : 'Business outcomes'}
            </h2>
            {study.isDemo ? (
              <p className="mt-4 max-w-[40ch] text-sm text-muted">
                This is a demo project. The outcomes below describe what the solution is designed to
                achieve, not measured results.
              </p>
            ) : null}
          </div>
          <ul className="space-y-5 lg:col-span-7">
            {study.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="border-b border-line pb-5 font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-medium tracking-[-0.02em]"
              >
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {next && next.slug !== study.slug ? (
        <section aria-label="Next case study" className="border-t border-line">
          <Link
            to={paths.caseStudy(next.slug)}
            className="group shell flex items-center justify-between gap-6 py-16"
          >
            <span>
              <span className="block text-sm text-muted">Next case study</span>
              <span className="mt-2 block font-display text-h2 font-semibold transition-colors group-hover:text-accent">
                {next.name}
              </span>
            </span>
            <ArrowRightIcon
              aria-hidden="true"
              className="size-8 shrink-0 transition-transform duration-500 group-hover:translate-x-2"
            />
          </Link>
        </section>
      ) : null}

      <ClosingCTA />
    </>
  )
}
