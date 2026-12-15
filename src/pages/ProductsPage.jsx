import { CheckIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import MaskReveal from '@/components/animations/MaskReveal.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import Badge from '@/components/ui/Badge.jsx'
import Button from '@/components/ui/Button.jsx'
import ProductMockup from '@/features/products/ProductMockup.jsx'
import { productStatus, products } from '@/data/products.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

export default function ProductsPage() {
  return (
    <>
      <Seo {...pageMeta.products} />
      <PageHero
        letter="P"
        title="Products in the making."
        lede="Alongside client work, we are designing our own software for industries we know well. Every product below is a planned offering and not yet available — register your interest to help shape it."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Products', to: paths.products },
        ]}
      />

      <div className="border-t border-line">
        {products.map((product, index) => (
          <section
            key={product.slug}
            id={product.slug}
            aria-labelledby={`product-${product.slug}`}
            className="border-b border-line py-20 md:py-28"
          >
            <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={cn('lg:col-span-7', index % 2 === 1 && 'lg:order-2')}>
                <MaskReveal className="rounded-[1.75rem]">
                  <div
                    role="img"
                    aria-label={`Illustrative interface for ${product.name}`}
                    className="rounded-[1.75rem] border border-line bg-surface p-5 sm:p-10"
                  >
                    <ProductMockup variant={product.mockup} />
                  </div>
                </MaskReveal>
              </div>
              <div className={cn('lg:col-span-5', index % 2 === 1 && 'lg:order-1')}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-accent">{product.letter}</span>
                  <Badge tone="accent" dot>
                    {productStatus}
                  </Badge>
                </div>
                <h2 id={`product-${product.slug}`} className="mt-5 text-h3 font-semibold">
                  {product.name}
                </h2>
                <p className="mt-4 text-lead text-muted">{product.summary}</p>
                <p className="mt-6 text-sm text-muted">
                  <span className="font-medium text-fg">Built for:</span> {product.audience}
                </p>
                <ul className="mt-6 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  to={`${paths.contact}?product=${product.slug}`}
                  variant="secondary"
                  className="mt-9"
                  arrow
                >
                  Register interest
                </Button>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ClosingCTA
        title="Need It Sooner? Let’s Build It."
        text="Every planned product started as a client problem. If you need something similar now, we can build a solution tailored to your business."
      />
    </>
  )
}
