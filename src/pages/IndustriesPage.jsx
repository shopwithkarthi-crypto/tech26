import { Link } from 'react-router-dom'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import MaskReveal from '@/components/animations/MaskReveal.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import IndustryArt from '@/features/industries/IndustryArt.jsx'
import { industries } from '@/data/industries.js'
import { getService } from '@/data/services.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

export default function IndustriesPage() {
  return (
    <>
      <Seo {...pageMeta.industries} />
      <PageHero
        letter="I"
        title="Industries we serve."
        lede="Every industry has its own rules, rhythms and regulations. We bring proven patterns and learn the details that make your business different."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Industries', to: paths.industries },
        ]}
      >
        <nav aria-label="Jump to an industry" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  to={`${paths.industries}#${industry.slug}`}
                  data-cursor="stick"
                  className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="border-t border-line">
        {industries.map((industry) => (
          <section
            key={industry.slug}
            id={industry.slug}
            aria-labelledby={`industry-${industry.slug}`}
            className="border-b border-line py-20 md:py-24"
          >
            <div className="shell grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <MaskReveal className="aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-surface p-5">
                  <IndustryArt variant={industry.art} />
                </MaskReveal>
              </div>
              <div className="lg:col-span-7">
                <h2 id={`industry-${industry.slug}`} className="text-h2 font-semibold">
                  {industry.name}
                </h2>
                <p className="mt-4 max-w-[48ch] text-lead text-muted">{industry.summary}</p>
                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold">Common challenges</h3>
                    <ul className="mt-4 space-y-3 text-muted">
                      {industry.challenges.map((challenge) => (
                        <li key={challenge} className="flex gap-3">
                          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-faint" />
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">What we build</h3>
                    <ul className="mt-4 space-y-3">
                      {industry.solutions.map((solution) => (
                        <li key={solution} className="flex gap-3">
                          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
                  {industry.services.map((slug) => {
                    const service = getService(slug)
                    return service ? (
                      <TextLink key={slug} to={paths.service(slug)} className="text-sm">
                        {service.title}
                      </TextLink>
                    ) : null
                  })}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ClosingCTA />
    </>
  )
}
