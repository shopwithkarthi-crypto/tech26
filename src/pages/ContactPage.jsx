import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import ContactForm from '@/features/contact/ContactForm.jsx'
import { contact, phoneHref, whatsappUrl } from '@/config/site.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

const nextSteps = [
  {
    title: 'We read your inquiry',
    text: 'Someone from the team reviews your goals, constraints and timeline.',
  },
  { title: 'We talk it through', text: 'A short call to clarify scope and answer your questions.' },
  {
    title: 'You get a clear proposal',
    text: 'Approach, phases, timeline and cost — in plain language.',
  },
]

function ContactMethod({ icon: IconComponent, label, value, href }) {
  const content = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line">
        <IconComponent aria-hidden="true" className="size-4 text-accent" />
      </span>
      <span>
        <span className="block text-xs text-muted">{label}</span>
        <span className="block font-medium">{value}</span>
      </span>
    </>
  )
  return (
    <li>
      {href ? (
        <a
          href={href}
          className="flex items-center gap-4 rounded-2xl p-2 -m-2 transition-colors hover:bg-fg/5"
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      ) : (
        <div className="flex items-center gap-4">{content}</div>
      )}
    </li>
  )
}

export default function ContactPage() {
  return (
    <>
      <Seo {...pageMeta.contact} />
      <PageHero
        letter="C"
        title="Start your project."
        lede="Tell us what you’re building. Share as much or as little as you like — we’ll reply with clear next steps."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Contact', to: paths.contact },
        ]}
      />

      <section aria-label="Project inquiry" className="border-t border-line pb-28 pt-16">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="mb-8 text-h3 font-semibold">Project inquiry</h2>
            <ContactForm />
          </div>

          <aside id="reach-us" aria-labelledby="reach-title" className="lg:col-span-4">
            <div className="space-y-12 lg:sticky lg:top-28">
              <div>
                <h2 id="reach-title" className="text-h3 font-semibold">
                  Reach us directly
                </h2>
                <ul className="mt-8 space-y-5">
                  <ContactMethod
                    icon={MailIcon}
                    label="Email"
                    value={contact.email}
                    href={`mailto:${contact.email}`}
                  />
                  {contact.phone ? (
                    <ContactMethod
                      icon={PhoneIcon}
                      label="Phone"
                      value={contact.phone}
                      href={phoneHref}
                    />
                  ) : null}
                  {whatsappUrl ? (
                    <ContactMethod
                      icon={MessageCircleIcon}
                      label="WhatsApp"
                      value="Chat with us"
                      href={whatsappUrl}
                    />
                  ) : null}
                  <ContactMethod
                    icon={MapPinIcon}
                    label="Location"
                    value={contact.address || contact.location}
                  />
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-semibold">What happens next</h2>
                <ol className="mt-6 space-y-6">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
                      <span className="font-mono text-sm text-accent">0{index + 1}</span>
                      <span>
                        <span className="block font-medium">{step.title}</span>
                        <span className="mt-1 block text-sm text-muted">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
