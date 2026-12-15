import { Link, useParams } from 'react-router-dom'
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import Button from '@/components/ui/Button.jsx'
import LetterTile from '@/components/ui/LetterTile.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import ServiceVisual from '@/features/services/ServiceVisual.jsx'
import { alphabet } from '@/data/alphabet.js'
import { processStages } from '@/data/process.js'
import { getService, services } from '@/data/services.js'
import { serviceMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { NotFoundView } from './NotFoundPage.jsx'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFoundView />

  const related = services
    .filter((item) => item.group === service.group && item.slug !== service.slug)
    .slice(0, 3)
  const letters = alphabet.filter((item) => item.service === service.slug)

  return (
    <>
      <Seo {...serviceMeta(service)} />
      <PageHero
        letter={service.letter}
        title={service.title}
        lede={service.summary}
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Services', to: paths.services },
          { label: service.title, to: paths.service(service.slug) },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to={`${paths.contact}?service=${service.slug}`} size="lg" arrow magnetic>
            Discuss your project
          </Button>
          <Button to={paths.services} size="lg" variant="secondary">
            All services
          </Button>
        </div>
      </PageHero>

      <section aria-label={`${service.title} illustration`} className="pb-16 md:pb-24">
        <div className="shell">
          <div className="is-inview group grid h-[min(26rem,60vw)] min-h-[16rem] place-items-center overflow-hidden rounded-[1.75rem] border border-line bg-surface p-8 md:p-14">
            <div className="h-full w-full max-w-3xl">
              <ServiceVisual variant={service.visual} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="fit-title" className="section-y border-t border-line">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="fit-title" className="text-h3 font-semibold">
              Who it’s for
            </h2>
            <ul className="mt-6 space-y-4">
              {service.idealFor.map((item) => (
                <li key={item} className="flex gap-3 text-lead text-muted">
                  <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-h3 font-semibold">What you get</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-line bg-surface p-5">
                  <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="cap-title" className="section-y border-t border-line">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="cap-title" className="text-h3 font-semibold">
              Capabilities
            </h2>
            {letters.length ? (
              <div className="mt-8">
                <p className="text-sm text-muted">In the Tech26 alphabet</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {letters.map((item) => (
                    <li
                      key={item.letter}
                      className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3 text-sm"
                    >
                      <LetterTile
                        letter={item.letter}
                        className="size-6 rounded-full text-[0.7rem]"
                        active
                      />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {service.capabilities.map((capability) => (
                <li key={capability} className="border-b border-line py-4 text-lg">
                  {capability}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <h3 className="text-sm font-medium text-muted">Typical technologies</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-xs"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <TextLink to={paths.technologies} className="mt-5 text-sm">
                See our full technology stack
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="delivery-title" className="section-y border-t border-line">
        <div className="shell">
          <h2 id="delivery-title" className="text-h3 font-semibold">
            How we deliver
          </h2>
          <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {processStages.map((stage) => (
              <li key={stage.id} className="rounded-2xl border border-line p-5">
                <span className="font-mono text-xs text-accent">{stage.number}</span>
                <p className="mt-3 font-semibold">{stage.name}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="related-title" className="section-y border-t border-line">
          <div className="shell">
            <h2 id="related-title" className="text-h3 font-semibold">
              Related services
            </h2>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={paths.service(item.slug)}
                    className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-6 transition-colors hover:border-line-strong"
                  >
                    <div className="flex items-center justify-between">
                      <LetterTile letter={item.letter} />
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                    <p className="mt-8 text-xl font-semibold tracking-[-0.02em]">{item.title}</p>
                    <p className="mt-2 text-sm text-muted">{item.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ClosingCTA />
    </>
  )
}
