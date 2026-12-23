import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import { ProductMark } from '@/components/products/ProductLogo.jsx'
import MegaMenuPanel from './MegaMenuPanel.jsx'
import { productIndex as products, productStyle } from '@/data/productIndex.js'
import { useDemoRequest } from '@/hooks/useDemoRequest.js'
import { paths } from '@/routes/paths.js'

/** Desktop products mega menu: every product with its mark and what it does. */
export default function ProductsMegaMenu(props) {
  const { onClose } = props
  const { openDemoRequest, prefetchDemoRequest } = useDemoRequest()
  return (
    <MegaMenuPanel id="products-menu" label="Products" {...props}>
      <div className="shell grid grid-cols-12 gap-8 py-10">
        <div className="col-span-9">
          <p className="text-sm font-medium text-fg">Tech26 products</p>
          <p className="mt-1 text-xs text-muted">
            Business software and website solutions, each shown through a guided demo.
          </p>
          <ul className="mt-5 grid grid-cols-3 gap-x-4 gap-y-1">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  to={paths.product(product.slug)}
                  onClick={onClose}
                  className="product-scope group -ml-2 flex gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-fg/5"
                  style={productStyle(product)}
                >
                  <ProductMark
                    product={product}
                    className="size-10 transition-transform duration-500 ease-out-expo group-hover:scale-105"
                  />
                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-medium leading-tight text-fg">
                      {product.name}
                      <span className="font-normal text-product-ink"> {product.shortCategory}</span>
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-muted">
                      {product.short}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-3 flex flex-col justify-between rounded-[1.25rem] border border-line bg-surface p-6">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">See it in action.</p>
            <p className="mt-2 text-sm text-muted">
              Book a walkthrough of any product, built around the way your business works.
            </p>
          </div>
          <div className="mt-6 flex flex-col items-start gap-4">
            <Button
              size="sm"
              arrow
              onPointerEnter={prefetchDemoRequest}
              onClick={() => {
                onClose()
                openDemoRequest()
              }}
            >
              Request a demo
            </Button>
            <TextLink to={paths.products}>View all products</TextLink>
          </div>
        </div>
      </div>
    </MegaMenuPanel>
  )
}
