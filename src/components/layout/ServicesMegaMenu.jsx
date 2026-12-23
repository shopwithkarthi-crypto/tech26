import { Link } from 'react-router-dom'
import LetterTile from '@/components/ui/LetterTile.jsx'
import Button from '@/components/ui/Button.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import MegaMenuPanel from './MegaMenuPanel.jsx'
import { servicesByGroup } from '@/data/services.js'
import { paths } from '@/routes/paths.js'

/** Desktop services mega menu (behaviour lives in MegaMenuPanel). */
export default function ServicesMegaMenu(props) {
  const { onClose } = props
  return (
    <MegaMenuPanel id="services-menu" label="Services" {...props}>
      <div className="shell grid grid-cols-12 gap-8 py-10">
        {servicesByGroup.map((group) => (
          <div key={group.id} className="col-span-3">
            <p className="text-sm font-medium text-fg">{group.name}</p>
            <p className="mt-1 text-xs text-muted">{group.summary}</p>
            <ul className="mt-5 space-y-1">
              {group.items.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={paths.service(service.slug)}
                    onClick={onClose}
                    className="group -ml-2 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-fg/5"
                  >
                    <LetterTile
                      letter={service.letter}
                      className="size-8 group-hover:border-accent group-hover:text-accent"
                    />
                    <span className="text-[0.92rem] text-fg">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-3 flex flex-col justify-between rounded-[1.25rem] border border-line bg-surface p-6">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">
              Not sure where to start?
            </p>
            <p className="mt-2 text-sm text-muted">
              Tell us the problem. We’ll suggest the right mix of services — or tell you if you
              don’t need us.
            </p>
          </div>
          <div className="mt-6 flex flex-col items-start gap-4">
            <Button to={paths.contact} size="sm" arrow onClick={onClose}>
              Talk to our team
            </Button>
            <TextLink to={paths.services}>All services</TextLink>
          </div>
        </div>
      </div>
    </MegaMenuPanel>
  )
}
