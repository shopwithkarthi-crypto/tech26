import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import { TechGrid, TechMarquee } from '@/features/home/TechStackSection.jsx'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

const selectionPrinciples = [
  {
    title: 'Fit the problem',
    text: 'We start from requirements — data, scale, team and budget — and choose tools that serve them.',
  },
  {
    title: 'Prefer proven tools',
    text: 'Mature, well-documented technology for core systems; newer tools where they clearly pay off.',
  },
  {
    title: 'Keep it maintainable',
    text: 'Fewer moving parts, clear conventions and documentation, so your team can own the result.',
  },
  {
    title: 'Avoid lock-in',
    text: 'Open standards and portable architecture wherever practical, so you keep your options open.',
  },
]

export default function TechnologiesPage() {
  return (
    <>
      <Seo {...pageMeta.technologies} />
      <PageHero
        letter="T"
        title="The right technology for each layer."
        lede="From interface to infrastructure to AI, we work with proven, widely supported tools — chosen for your problem, not for novelty."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Technologies', to: paths.technologies },
        ]}
      />
      <TechMarquee className="pb-20" />

      <section aria-labelledby="stack-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading id="stack-title" title="Our stack, by layer." />
          <div className="mt-14">
            <TechGrid />
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading
            id="choose-title"
            title="How we choose."
            lede="Technology decisions outlive projects. These principles guide every recommendation we make."
          />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {selectionPrinciples.map((principle) => (
              <li key={principle.title} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{principle.title}</h3>
                <p className="mt-3 text-muted">{principle.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
