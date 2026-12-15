import { InfoIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import CaseStudyPreview from '@/features/portfolio/CaseStudyPreview.jsx'
import { caseStudies } from '@/data/caseStudies.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

export default function PortfolioPage() {
  return (
    <>
      <Seo {...pageMeta.portfolio} />
      <PageHero
        letter="W"
        title="Portfolio and case studies."
        lede="How we approach real business problems — from discovery to architecture to the interface people use every day."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Portfolio', to: paths.portfolio },
        ]}
      >
        <div
          role="note"
          className="mt-10 flex max-w-2xl gap-3 rounded-2xl border border-violet/40 bg-violet/8 p-5 text-sm"
        >
          <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          <p>
            <strong className="font-semibold">These are demo projects.</strong> Each one is a
            concept built around a common industry problem to show our process. They do not describe
            work for a specific client, and outcomes describe what each solution is designed to
            achieve rather than measured results.
          </p>
        </div>
      </PageHero>

      <section aria-label="Case studies" className="border-t border-line py-20 md:py-28">
        <div className="shell space-y-24 lg:space-y-36">
          {caseStudies.map((study, index) => (
            <CaseStudyPreview
              key={study.slug}
              study={study}
              reverse={index % 2 === 1}
              headingLevel="h2"
            />
          ))}
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
