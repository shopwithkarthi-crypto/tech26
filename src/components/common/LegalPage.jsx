import { Link } from 'react-router-dom'
import Seo from '@/components/common/Seo.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import { legal } from '@/config/site.js'
import { paths } from '@/routes/paths.js'

/** Shared layout for the privacy policy and terms: a table of contents and readable prose. */
export default function LegalPage({ meta, title, intro, sections }) {
  return (
    <>
      <Seo {...meta} />
      <PageHero
        letter="L"
        title={title}
        lede={intro}
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: title, to: meta.path },
        ]}
      >
        {legal.lastUpdated ? (
          <p className="mt-8 text-sm text-muted">Last updated: {legal.lastUpdated}</p>
        ) : null}
      </PageHero>

      <div className="border-t border-line py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <ol className="space-y-2 text-sm lg:sticky lg:top-28">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <Link
                    to={`${meta.path}#${section.id}`}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    {index + 1}. {section.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[70ch] lg:col-span-8 lg:col-start-5">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="border-b border-line py-10 first:pt-0"
              >
                <h2 className="text-h3 font-semibold">
                  {index + 1}. {section.title}
                </h2>
                <div className="mt-5 space-y-4 leading-relaxed text-muted">
                  {section.body.map((paragraph) =>
                    Array.isArray(paragraph) ? (
                      <ul key={paragraph.join()} className="list-disc space-y-2 pl-5">
                        {paragraph.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={paragraph}>{paragraph}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
