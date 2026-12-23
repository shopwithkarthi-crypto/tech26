import { cn } from '@/utils/cn.js'

/** The product's availability, from its configured status. */
export default function ProductStatus({ product, className }) {
  return (
    <span
      className={cn(
        'product-scope inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted',
        className,
      )}
      style={{ '--p-accent': product.theme.accent }}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-product" />
      {product.statusLabel}
    </span>
  )
}
