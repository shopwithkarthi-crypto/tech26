import { createElement } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import SplitText from '@/components/animations/SplitText.jsx'
import { cn } from '@/utils/cn.js'

/**
 * Section title block: an animated headline, optional lede and an optional
 * link aligned to the baseline on wide screens.
 */
export default function SectionHeading({
  title,
  lede,
  as = 'h2',
  link,
  id,
  className,
  titleClassName,
}) {
  return (
    <div className={cn('grid gap-8 lg:grid-cols-12 lg:items-end', className)}>
      <div className="lg:col-span-8">
        {createElement(
          as,
          { id, className: cn('max-w-[16ch] text-h2 font-semibold', titleClassName) },
          <SplitText text={title} />,
        )}
      </div>
      {lede || link ? (
        <div className="lg:col-span-4">
          {lede ? <p className="max-w-[44ch] text-lead text-muted">{lede}</p> : null}
          {link ? (
            <TextLink to={link.to} className="mt-6">
              {link.label}
            </TextLink>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export function TextLink({ to, children, className }) {
  return (
    <Link
      to={to}
      className={cn(
        'group/link inline-flex items-center gap-2 font-medium text-fg transition-colors hover:text-accent',
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRightIcon
        aria-hidden="true"
        className="size-4 transition-transform duration-300 ease-out-expo group-hover/link:translate-x-1"
      />
    </Link>
  )
}
