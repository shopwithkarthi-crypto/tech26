import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import SectionHeading, { TextLink } from '@/components/ui/SectionHeading.jsx'
import ScrollHighlight from '@/components/animations/ScrollHighlight.jsx'
import SplitText from '@/components/animations/SplitText.jsx'
import { nameStory, values } from '@/data/company.js'
import { processStages } from '@/data/process.js'
import { servicesByGroup } from '@/data/services.js'
import { pageMeta } from '@/config/seo.js'
import { site } from '@/config/site.js'
import { paths } from '@/routes/paths.js'

export default function AboutPage() {
  return (
    <>
      <Seo {...pageMeta.about} />
      <PageHero
        letter="A"
        title="A technology partner from A to Z."
        lede="Tech26 is an Indian technology company helping startups, growing businesses and enterprises worldwide turn ideas into dependable, scalable software."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'About', to: paths.about },
        ]}
      />

      <section aria-labelledby="name-title" className="section-y border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="name-title" className="text-h3 font-semibold">
              Why 26
            </h2>
          </div>
          <div className="space-y-8 lg:col-span-8">
            <ScrollHighlight
              text={nameStory[0]}
              className="max-w-[26ch] font-display text-h2 font-semibold"
            />
            {nameStory.slice(1).map((paragraph) => (
              <p key={paragraph} className="max-w-[60ch] text-lead text-muted">
                {paragraph}
              </p>
            ))}
            <dl className="grid max-w-[60ch] gap-6 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted">{site.founder.role}</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-[-0.02em]">
                  {site.founder.name}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Where we work</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-[-0.02em]">
                  {site.positioning}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Vision and mission" className="section-y border-t border-line">
        <div className="shell grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2">
          {[
            { title: 'Vision', text: site.vision },
            { title: 'Mission', text: site.mission },
          ].map((item) => (
            <article key={item.title} className="bg-bg p-8 sm:p-12">
              <h2 className="font-mono text-sm font-normal text-accent">{item.title}</h2>
              <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.025em]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-title" className="section-y">
        <div className="shell">
          <SectionHeading id="values-title" title="What we believe." />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{value.title}</h3>
                <p className="mt-3 text-muted">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className="section-y border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="how-title" className="text-h2 font-semibold">
              <SplitText text="How we work." />
            </h2>
            <p className="mt-6 max-w-[42ch] text-lead text-muted">
              Every engagement follows the same disciplined lifecycle, scaled to the size of the
              work.
            </p>
          </div>
          <ol className="lg:col-span-7">
            {processStages.map((stage) => (
              <li
                key={stage.id}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5 first:border-t"
              >
                <span className="font-mono text-sm text-accent">{stage.number}</span>
                <div>
                  <h3 className="text-lg font-semibold">{stage.name}</h3>
                  <p className="mt-1 text-sm text-muted">{stage.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading
            id="capabilities-title"
            title="What we do."
            link={{ to: paths.services, label: 'Explore services' }}
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {servicesByGroup.map((group) => (
              <div key={group.id}>
                <h3 className="text-lg font-semibold">{group.name}</h3>
                <p className="mt-1 text-sm text-muted">{group.summary}</p>
                <ul className="mt-5 space-y-2">
                  {group.items.map((service) => (
                    <li key={service.slug}>
                      <TextLink
                        to={paths.service(service.slug)}
                        className="text-[0.95rem] font-normal"
                      >
                        {service.title}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
