import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import LetterTile from '@/components/ui/LetterTile.jsx'
import { engagementModels, servicesByGroup } from '@/data/services.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

export default function ServicesPage() {
  return (
    <>
      <Seo {...pageMeta.services} />
      <PageHero
        letter="S"
        title="Services, from A to Z."
        lede="Twelve capabilities delivered by one accountable team — so strategy, design, engineering, cloud and support never fall between vendors."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Services', to: paths.services },
        ]}
      />

      {servicesByGroup.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`group-${group.id}`}
          className="border-t border-line py-16 md:py-24"
        >
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id={`group-${group.id}`} className="text-h3 font-semibold lg:sticky lg:top-28">
                {group.name}
                <span className="mt-3 block font-sans text-base font-normal tracking-normal text-muted">
                  {group.summary}
                </span>
              </h2>
            </div>
            <ul className="lg:col-span-8">
              {group.items.map((service) => (
                <li key={service.slug} className="border-b border-line first:border-t">
                  <Link
                    to={paths.service(service.slug)}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 sm:gap-8"
                  >
                    <LetterTile
                      letter={service.letter}
                      className="size-11 text-sm group-hover:border-accent group-hover:text-accent"
                    />
                    <span>
                      <span className="block font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent">
                        {service.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{service.short}</span>
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section aria-labelledby="engage-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading
            id="engage-title"
            title="Ways to work together."
            lede="Choose the model that fits the work. Many clients start with a defined project and continue with a partnership."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-3">
            {engagementModels.map((model) => (
              <article key={model.name} className="bg-bg p-8">
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{model.name}</h3>
                <p className="mt-3 text-muted">{model.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
