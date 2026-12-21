import { useSearchParams } from 'react-router-dom'
import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import WhatsAppIcon from '@/components/common/WhatsAppIcon.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import { contact, phoneHref } from '@/config/site.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { contactLinks, topicFrom } from '@/utils/contactLinks.js'

const nextSteps = [
  {
    title: 'We read your message',
    text: 'Someone from the team reviews your goals, constraints and timeline.',
  },
  { title: 'We talk it through', text: 'A short call to clarify scope and answer your questions.' },
  {
    title: 'You get a clear proposal',
    text: 'Approach, phases, timeline and cost — in plain language.',
  },
]

function ContactMethod({ icon: IconComponent, label, value, href }) {
  const external = href?.startsWith('http')
  const content = (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover/method:border-accent">
        <IconComponent aria-hidden="true" className="size-5 text-accent" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-muted">{label}</span>
        <span className="mt-1 block font-display text-[clamp(1.05rem,2.1vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]">
          {value}
        </span>
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </span>
      {href ? (
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-muted transition-[transform,color] max-[359px]:hidden duration-300 ease-out-expo group-hover/method:-translate-y-0.5 group-hover/method:translate-x-0.5 group-hover/method:text-fg"
        />
      ) : null}
    </>
  )
  const className = 'flex items-center gap-5 py-6'
  return (
    <li>
      {href ? (
        <a
          href={href}
          className={`group/method ${className}`}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  )
}

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const links = contactLinks(topicFrom(searchParams))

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

      <div className="border-t border-line pb-28 pt-16">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <section aria-labelledby="reach-title" className="lg:col-span-7">
            <h2 id="reach-title" className="text-h3 font-semibold">
              Reach us directly
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              <ContactMethod
                icon={MailIcon}
                label="Email"
                value={contact.email}
                href={links.email}
              />
              {links.whatsapp ? (
                <ContactMethod
                  icon={WhatsAppIcon}
                  label="WhatsApp"
                  value="Chat with us"
                  href={links.whatsapp}
                />
              ) : null}
              {contact.phone ? (
                <ContactMethod
                  icon={PhoneIcon}
                  label="Phone"
                  value={contact.phone}
                  href={phoneHref}
                />
              ) : null}
              <ContactMethod
                icon={MapPinIcon}
                label="Location"
                value={contact.address || contact.location}
              />
            </ul>
          </section>

          <section aria-labelledby="next-title" className="lg:col-span-4 lg:col-start-9">
            <h2 id="next-title" className="text-h3 font-semibold">
              What happens next
            </h2>
            <ol className="mt-8 space-y-7">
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
          </section>
        </div>
      </div>
    </>
  )
}
