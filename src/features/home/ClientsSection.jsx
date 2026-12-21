import SplitText from '@/components/animations/SplitText.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import { clients } from '@/data/clients.js'

/** The client names are the visual: one oversized row each, nothing else competing. */
export default function ClientsSection() {
  return (
    <section aria-labelledby="clients-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="clients-title"
          title="Our Clients."
          lede="Businesses we work with in India and the United States."
        />
        {/* Pointing at one name quiets the others. */}
        <ul className="group/clients mt-14 border-t border-line lg:mt-20">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex flex-col gap-x-10 gap-y-2 border-b border-line py-7 transition-opacity duration-500 ease-out-expo group-hover/clients:opacity-35 hover:opacity-100! sm:flex-row sm:items-baseline-last sm:justify-between md:py-9"
            >
              <h3 className="min-w-0 text-[clamp(2.6rem,8.2vw,8rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
                <SplitText text={client.name} />
              </h3>
              {/* A shared width lines the details up as a column from row to row. */}
              <div className="shrink-0 text-lead sm:w-[12.5em]">
                <p className="font-medium text-fg">{client.industry}</p>
                <p className="text-muted">{client.location}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
