import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn.js'

export default function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm text-muted', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-fg">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.to} className="transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                  <span aria-hidden="true" className="text-faint">
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
