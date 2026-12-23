import { Link, useParams } from 'react-router-dom'
import { ArrowUpRightIcon, MessageSquareTextIcon } from 'lucide-react'
import Seo from '@/components/common/Seo.jsx'
import Icon from '@/components/common/Icon.jsx'
import WhatsAppIcon from '@/components/common/WhatsAppIcon.jsx'
import SplitText from '@/components/animations/SplitText.jsx'
import Button from '@/components/ui/Button.jsx'
import ProductExperience from '@/components/products/ProductExperience.jsx'
import ProductFAQ from '@/components/products/ProductFAQ.jsx'
import ProductFeatures from '@/components/products/ProductFeatures.jsx'
import ProductHero from '@/components/products/ProductHero.jsx'
import ProductLogo from '@/components/products/ProductLogo.jsx'
import ProductWorkflow from '@/components/products/ProductWorkflow.jsx'
import { getProduct, products, productStyle } from '@/data/products.js'
import { productBreadcrumbs, productMeta } from '@/config/productSeo.js'
import { useDemoRequest } from '@/hooks/useDemoRequest.js'
import { paths } from '@/routes/paths.js'
import { productWhatsappLink } from '@/utils/demoRequest.js'
import { cn } from '@/utils/cn.js'
import { NotFoundView } from './NotFoundPage.jsx'

function Section({ id, title, lede, children, className, labelledBy }) {
  const headingId = labelledBy ?? `${id}-title`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('border-t border-line py-20 md:py-28', className)}
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id={headingId} className="max-w-[18ch] text-h2 font-semibold lg:col-span-7">
            <SplitText text={title} />
          </h2>
          {lede ? <p className="max-w-[46ch] text-lead text-muted lg:col-span-5">{lede}</p> : null}
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  )
}

/** Every product page, driven by the product's configuration. */
export default function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { openDemoRequest, prefetchDemoRequest } = useDemoRequest()
  if (!product) return <NotFoundView />

  const service = product.kind === 'service'
  const others = products.filter((item) => item.slug !== product.slug)
  const related = [...others.slice(products.indexOf(product)), ...others].slice(0, 3)
  const whatsapp = productWhatsappLink(product)
  const demoProps = {
    onClick: () => openDemoRequest(product.slug),
    onPointerEnter: prefetchDemoRequest,
    onFocus: prefetchDemoRequest,
  }

  return (
    <div className="product-scope" style={productStyle(product)}>
      <Seo {...productMeta(product)} />
      <ProductHero product={product} breadcrumbs={productBreadcrumbs(product)} />

      <Section
        id="challenges"
        title={service ? 'What holds a website back.' : 'The problems it is built to solve.'}
        lede={
          service
            ? 'The common reasons a business website fails to bring in work, and what Web26 is designed to fix.'
            : `${product.name} is designed around these everyday problems.`
        }
      >
        <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
          {product.challenges.map((challenge) => (
            <li key={challenge.title} className="border-b border-line py-8">
              <h3 className="flex items-start gap-3 text-xl font-semibold tracking-[-0.02em]">
                <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-product" />
                {challenge.title}
              </h3>
              <p className="mt-3 max-w-[48ch] pl-8 text-muted">{challenge.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="features"
        title={service ? 'Everything your website needs.' : `Everything ${product.name} covers.`}
        lede={`${product.features.length} ${service ? 'services' : 'capabilities'} in ${product.modules.length} groups.`}
      >
        <ProductFeatures modules={product.modules} />
      </Section>

      {product.previews.length ? (
        <Section
          id="experience"
          title={service ? 'Website concepts.' : `See ${product.name} at work.`}
          lede={
            service
              ? 'Concepts for the kinds of sites we build. Yours is designed around your brand and content.'
              : 'Concept screens with sample data. Your demo follows your own workflows.'
          }
        >
          <ProductExperience product={product} />
        </Section>
      ) : null}

      <Section
        id="workflow"
        title={service ? 'How we build your website.' : 'How the work flows.'}
        lede={`From ${product.workflow[0].title.toLowerCase()} to ${product.workflow.at(-1).title.toLowerCase()}, in ${product.workflow.length} connected steps.`}
      >
        <ProductWorkflow steps={product.workflow} />
      </Section>

      <Section id="industries" title="Who it’s for.">
        <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {product.industries.map((industry) => (
            <li key={industry.name} className="bg-bg p-6 md:p-8">
              <h3 className="text-lg font-semibold tracking-[-0.02em]">{industry.name}</h3>
              <p className="mt-2 text-muted">{industry.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="benefits" title="What changes for your business.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {product.benefits.map((benefit) => (
            <li key={benefit.id} className="rounded-[1.5rem] border border-line bg-surface p-6">
              <Icon name={benefit.icon} className="size-6 text-product-ink" />
              <h3 className="mt-8 text-lg font-semibold tracking-[-0.02em]">{benefit.title}</h3>
              <p className="mt-2 text-muted">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" title="Questions, answered.">
        <div className="lg:ml-auto lg:w-2/3">
          <ProductFAQ faqs={product.faqs} />
        </div>
      </Section>

      <section
        aria-labelledby="product-cta-title"
        className="relative isolate overflow-hidden border-t border-line py-24 md:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(120vw,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--p-glow),transparent)]"
        />
        <div className="shell flex flex-col items-center text-center">
          <ProductLogo product={product} size="md" />
          <h2 id="product-cta-title" className="mt-8 max-w-[16ch] text-h1 font-semibold">
            <SplitText
              text={
                service
                  ? 'Let’s plan your website.'
                  : `See ${product.name} with your own workflows.`
              }
            />
          </h2>
          <p className="mt-6 max-w-[48ch] text-lead text-muted">
            {service
              ? 'Tell us about your business and goals. We will reply with an approach, a timeline and a proposal.'
              : 'Book a walkthrough with the Tech26 team, or ask us anything first.'}
          </p>
          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button variant="product" size="lg" magnetic {...demoProps}>
              {product.demoLabel}
            </Button>
            <Button to={`${paths.contact}?product=${product.slug}`} variant="secondary" size="lg">
              <span className="inline-flex items-center gap-2">
                <MessageSquareTextIcon aria-hidden="true" className="size-4" />
                Contact sales
              </span>
            </Button>
            {whatsapp ? (
              <Button href={whatsapp} variant="secondary" size="lg">
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="size-4" />
                  WhatsApp enquiry
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="border-t border-line py-16 md:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-title" className="text-h3 font-semibold">
              More from Tech26
            </h2>
            <Link
              to={paths.products}
              className="text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              All products
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to={paths.product(item.slug)}
                  className="product-scope group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-6 transition-colors duration-500 hover:border-product/45"
                  style={productStyle(item)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <ProductLogo product={item} size="sm" />
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <p className="mt-6 text-sm font-medium text-product-ink">{item.category}</p>
                  <p className="mt-1 text-sm text-muted">{item.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
