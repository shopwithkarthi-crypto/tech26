import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CaseStudyPreview from '@/features/portfolio/CaseStudyPreview.jsx'
import { caseStudies } from '@/data/caseStudies.js'
import { paths } from '@/routes/paths.js'

export default function PortfolioSection() {
  return (
    <section aria-labelledby="work-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="work-title"
          title="Concept Work, Built to Show How We Think."
          lede="These demo projects walk through real business problems and how we would solve them. Client case studies will appear here as projects are approved for publication."
          link={{ to: paths.portfolio, label: 'All case studies' }}
        />
        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-32">
          {caseStudies.slice(0, 3).map((study, index) => (
            <CaseStudyPreview key={study.slug} study={study} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
