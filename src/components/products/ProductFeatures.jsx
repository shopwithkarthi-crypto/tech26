import { CheckIcon } from 'lucide-react'
import Icon from '@/components/common/Icon.jsx'
import { cn } from '@/utils/cn.js'

/** A product's features, grouped into its modules. */
export default function ProductFeatures({ modules }) {
  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      {modules.map((module) => (
        <li
          key={module.title}
          className="flex flex-col rounded-[1.5rem] border border-line bg-surface p-6 transition-colors duration-500 hover:border-product/40 md:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-product/12 text-product-ink">
              <Icon name={module.icon} className="size-6" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.02em]">{module.title}</h3>
              <p className="mt-1 text-muted">{module.text}</p>
            </div>
          </div>
          <ul
            className={cn(
              'mt-6 grid gap-x-6 gap-y-2.5 border-t border-line pt-6',
              module.features.length > 3 && 'sm:grid-cols-2',
            )}
          >
            {module.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[0.95rem]">
                <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-product-ink" />
                {feature}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
