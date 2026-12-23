import { Link } from 'react-router-dom'
import { MailIcon, PhoneIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import Icon from '@/components/common/Icon.jsx'
import WhatsAppIcon from '@/components/common/WhatsAppIcon.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Button from '@/components/ui/Button.jsx'
import DemoRequestForm from '@/components/products/DemoRequestForm.jsx'
import ProductEcosystem from '@/components/products/ProductEcosystem.jsx'
import ProductGrid from '@/components/products/ProductGrid.jsx'
import { ProductMark } from '@/components/products/ProductLogo.jsx'
import ProductShowcaseTabs from '@/components/products/ProductShowcaseTabs.jsx'
import { contact, phoneHref, whatsappLink } from '@/config/site.js'
import { pageMeta } from '@/config/seo.js'
import {
  ecosystemBenefits,
  ecosystemIndustries,
  getProduct,
  products,
  productStyle,
} from '@/data/products.js'
import { useScrollTo } from '@/hooks/useLenis.js'
import { paths } from '@/routes/paths.js'

const NUMBER_WORDS = [
  'No',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
]
const countWord = (count) => NUMBER_WORDS[count] ?? String(count)

export default function ProductsPage() {
  const scrollTo = useScrollTo()
  const jumpTo = (id) => () => scrollTo(document.getElementById(id))
  const whatsapp = whatsappLink(
    'Hello Tech26, I am interested in learning more about your products for my business. Please share additional details and arrange a demo.',
  )

  return (
    <>
      <Seo {...pageMeta.products} />
      <PageHero
        letter="P"
        title="One Technology Brand. Solutions for Every Business."
        lede="From jewellery and manufacturing to finance, retail and property management, Tech26 delivers technology solutions designed around real business needs."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Products', to: paths.products },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" arrow magnetic onClick={jumpTo('products')}>
            Explore products
          </Button>
          <Button size="lg" variant="secondary" onClick={jumpTo('request-demo')}>
            Request a demo
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="ecosystem-title" className="pb-20 md:pb-28">
        <div className="shell">
          <div className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12">
            <h2 id="ecosystem-title" className="text-h3 font-semibold lg:col-span-5">
              {countWord(products.length)} products, set in the alphabet.
            </h2>
            <p className="max-w-[52ch] text-muted lg:col-span-7">
              Tech26 is named for the 26 letters of the English alphabet: technology from A to Z.
              Each product takes its place at its own letter, in its own colour, and every one is
              built and supported by the same team.
            </p>
          </div>
          <div className="mt-10">
            <ProductEcosystem />
          </div>
        </div>
      </section>

      <section
        id="products"
        aria-labelledby="grid-title"
        className="section-y border-t border-line"
      >
        <div className="shell">
          <SectionHeading
            id="grid-title"
            title="Find the right product."
            lede="Filter by the kind of business you run. Every product is shown through a demo built around your own workflows."
          />
          <div className="mt-12 md:mt-16">
            <ProductGrid />
          </div>
        </div>
      </section>

      <section aria-labelledby="screens-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading
            id="screens-title"
            title="A closer look."
            lede="Concept screens with sample data, one for each product."
          />
          <div className="mt-12 md:mt-16">
            <ProductShowcaseTabs />
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section-y border-t border-line">
        <div className="shell">
          <SectionHeading id="why-title" title="Why Tech26 products." />
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {ecosystemBenefits.map((benefit) => (
              <li key={benefit.title} className="border-t border-line pt-6">
                <Icon name={benefit.icon} className="size-6 text-accent" />
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{benefit.title}</h3>
                <p className="mt-3 text-muted">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industries-title" className="section-y border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="industries-title" className="max-w-[12ch] text-h2 font-semibold">
              Industries we serve.
            </h2>
            <p className="mt-6 max-w-[36ch] text-muted">
              Most businesses need more than one system. These are the products each industry
              usually starts with.
            </p>
            <Link
              to={paths.industries}
              className="mt-6 inline-block text-sm font-medium text-fg underline-offset-4 hover:underline"
            >
              How we work with each industry
            </Link>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {ecosystemIndustries.map((industry) => (
              <li
                key={industry.name}
                className="flex flex-col gap-4 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <h3 className="font-sans text-lg font-medium">{industry.name}</h3>
                <ul className="flex flex-wrap gap-2" aria-label={`Products for ${industry.name}`}>
                  {industry.products.map((slug) => {
                    const product = getProduct(slug)
                    return (
                      <li key={slug}>
                        <Link
                          to={paths.product(slug)}
                          className="product-scope inline-flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3 text-sm transition-colors hover:border-product/60"
                          style={productStyle(product)}
                        >
                          <ProductMark product={product} className="size-6" />
                          {product.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="request-demo"
        aria-labelledby="request-title"
        className="section-y border-t border-line"
      >
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="request-title" className="max-w-[12ch] text-h2 font-semibold">
              Request a demo.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lead text-muted">
              Choose a product and tell us about your business. We will reply to arrange a
              walkthrough based on how you work.
            </p>
            <ul className="mt-10 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent('Product enquiry')}`}
                  className="inline-flex items-center gap-3 text-fg hover:text-accent"
                >
                  <MailIcon aria-hidden="true" className="size-4 text-muted" />
                  {contact.email}
                </a>
              </li>
              {contact.phone ? (
                <li>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-3 text-fg hover:text-accent"
                  >
                    <PhoneIcon aria-hidden="true" className="size-4 text-muted" />
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {whatsapp ? (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-fg hover:text-accent"
                  >
                    <WhatsAppIcon className="size-4 text-muted" />
                    Chat on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <div className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-10 lg:col-span-7">
            <DemoRequestForm />
          </div>
        </div>
      </section>
    </>
  )
}
