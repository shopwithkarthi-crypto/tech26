import Seo from '@/components/common/Seo.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Button from '@/components/ui/Button.jsx'
import Badge from '@/components/ui/Badge.jsx'
import { hiringAreas, hiringSteps, openings, values, workPerks } from '@/data/company.js'
import { contact } from '@/config/site.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

const applyHref = (subject) =>
  `mailto:${contact.careersEmail}?subject=${encodeURIComponent(subject)}`

export default function CareersPage() {
  return (
    <>
      <Seo {...pageMeta.careers} />
      <PageHero
        letter="J"
        title="Build what’s next with us."
        lede="We are a team of engineers and designers who care about clear thinking, careful craft and software that genuinely helps the businesses using it."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Careers', to: paths.careers },
        ]}
      >
        <div className="mt-10">
          <Button href={applyHref('Application — Tech26')} size="lg" arrow>
            Send your profile
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="why-join-title" className="section-y border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="why-join-title" className="text-h2 font-semibold">
              Why work here
            </h2>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {workPerks.map((perk) => (
                <li
                  key={perk}
                  className="border-b border-line pb-4 font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-medium tracking-[-0.02em]"
                >
                  {perk}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-muted">
              Our values: {values.map((value) => value.title.toLowerCase()).join(', ')}.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading id="areas-title" title="Areas we hire in." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {hiringAreas.map((area) => (
              <li key={area.title} className="bg-bg p-7">
                <h3 className="text-lg font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm text-muted">{area.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="openings-title" className="section-y border-t border-line">
        <div className="shell">
          <h2 id="openings-title" className="text-h2 font-semibold">
            Open positions
          </h2>
          {openings.length ? (
            <ul className="mt-10 border-t border-line">
              {openings.map((role) => (
                <li
                  key={role.title}
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-6"
                >
                  <div>
                    <h3 className="text-xl font-semibold">{role.title}</h3>
                    <p className="mt-1 text-sm text-muted">{role.summary}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge>{role.type}</Badge>
                    <Badge>{role.location}</Badge>
                    <Button
                      href={applyHref(`Application — ${role.title}`)}
                      size="sm"
                      variant="secondary"
                    >
                      Apply
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 rounded-[1.75rem] border border-line bg-surface p-8 sm:p-12">
              <p className="max-w-[52ch] text-lead">
                There are no openings listed right now. If your work fits one of the areas above,
                send us your profile and a link to something you’ve built — we read every message.
              </p>
              <Button
                href={applyHref('Open application — Tech26')}
                variant="secondary"
                className="mt-8"
                arrow
              >
                Email {contact.careersEmail}
              </Button>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="hiring-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading id="hiring-title" title="How hiring works." />
          <ol className="mt-14 grid gap-3 md:grid-cols-5">
            {hiringSteps.map((step, index) => (
              <li key={step.title} className="rounded-[1.5rem] border border-line p-6">
                <span className="font-mono text-sm text-accent">0{index + 1}</span>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
