import { Link } from 'react-router-dom'
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react'
import ProductLogo from './ProductLogo.jsx'
import ProductPreview from './ProductPreview.jsx'
import ProductStatus from './ProductStatus.jsx'
import { productStyle } from '@/data/products.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

/**
 * A product at a glance: logo, category, summary, a concept screen, three
 * highlights and a link to its page. The whole card is clickable through the
 * link's stretched hit area. `wide` puts the screen beside the text on large
 * screens; otherwise it sits between the summary and the highlights.
 */
export default function ProductCard({ product, wide = false, headingLevel = 'h3', className }) {
  const Heading = headingLevel
  const textColumn = wide && 'lg:col-start-1'
  return (
    <article
      className={cn(
        'product-scope group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-product/45 focus-within:border-product/45 md:p-7',
        wide &&
          'lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_auto_auto_1fr_auto] lg:gap-x-10',
        className,
      )}
      style={productStyle(product)}
    >
      {/* A wash of the product's colour behind the screen, stronger on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1/4 -top-1/3 -z-10 aspect-square w-3/4 rounded-full bg-[radial-gradient(closest-side,var(--p-glow),transparent)] opacity-40 transition-opacity duration-700 group-hover:opacity-100"
      />

      <div className={cn('order-1 flex items-start justify-between gap-4', textColumn)}>
        <Heading className="m-0">
          <ProductLogo product={product} size="md" />
        </Heading>
        <ProductStatus product={product} className="max-[400px]:hidden" />
      </div>
      <p className={cn('order-1 mt-4 text-sm font-medium text-product-ink', textColumn)}>
        {product.category}
      </p>
      <p className={cn('order-1 mt-2 max-w-[52ch] text-muted', textColumn)}>{product.summary}</p>

      <div
        className={cn(
          'order-2 mt-6 transition-[translate] duration-700 ease-out-expo group-hover:-translate-y-1',
          wide ? 'lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-center' : '-mx-1',
        )}
      >
        <ProductPreview product={product} compact={!wide} />
      </div>

      <ul className={cn('order-3 space-y-2.5 text-sm', wide ? 'mt-6' : 'mt-auto pt-6', textColumn)}>
        {product.highlights.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-product-ink" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to={paths.product(product.slug)}
        data-cursor="Explore"
        className={cn(
          'order-4 mt-7 inline-flex items-center gap-2 self-start text-sm font-medium text-fg transition-colors after:absolute after:inset-0 after:content-[""] hover:text-product-ink',
          wide && 'lg:col-start-1 lg:self-end',
        )}
      >
        Explore {product.name}
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  )
}
