/**
 * Page metadata for every route. Pages render it through <Seo />, and the
 * post-build script uses `allRoutes()` (sitemap.js) to write per-route HTML
 * heads, sitemap.xml and robots.txt — so both always agree. Product pages
 * have their own module, productSeo.js, so the full product catalogue loads
 * only with them.
 */
import { site } from './site.js'
import { paths } from '../routes/paths.js'
import { productIndex } from '../data/productIndex.js'
import {
  articleSchema,
  breadcrumbSchema,
  organizationSchema,
  productListSchema,
  serviceSchema,
  websiteSchema,
} from '../utils/structuredData.js'

export const title = (text) => `${text} | ${site.name}`

export const pageMeta = {
  home: {
    path: paths.home,
    title: `${site.name} — Everything Technology. Software, AI & Cloud from A to Z`,
    description:
      'Tech26 builds software, web and mobile apps, AI automation and cloud solutions for businesses worldwide. Everything technology, from A to Z.',
    jsonLd: [organizationSchema(), websiteSchema()],
    priority: 1,
  },
  about: {
    path: paths.about,
    title: title('About Us — A Technology Partner from A to Z'),
    description:
      'Tech26 is an Indian technology company helping businesses worldwide turn ideas into scalable software. Our story, vision, mission and values.',
    jsonLd: [organizationSchema()],
    priority: 0.8,
  },
  services: {
    path: paths.services,
    title: title('Services — Software, Apps, AI, Cloud & Security'),
    description:
      'Custom software, web and mobile apps, SaaS, AI automation, cloud and DevOps, ERP and CRM, UI/UX, APIs, cybersecurity, IT consulting and support.',
    priority: 0.9,
  },
  products: {
    path: paths.products,
    title: title('Products — Business Software and Website Solutions'),
    description:
      'Jewel26, Core26, Stay26, Books26, Trade26, Web26 and POS26: Tech26 software for jewellery, manufacturing, PGs, accounting, FMCG, retail and websites.',
    image: '/og/products.png',
    imageAlt: `The Tech26 products: ${productIndex.map((product) => product.name).join(', ')}`,
    imageSize: { width: 1200, height: 630 },
    jsonLd: [
      productListSchema(productIndex, paths.product),
      breadcrumbSchema([
        { label: 'Home', to: paths.home },
        { label: 'Products', to: paths.products },
      ]),
    ],
    priority: 0.9,
  },
  industries: {
    path: paths.industries,
    title: title('Industries We Serve'),
    description:
      'Technology solutions for finance, retail and jewellery, manufacturing, logistics, healthcare, education, hospitality, e-commerce and professional services.',
    priority: 0.7,
  },
  portfolio: {
    path: paths.portfolio,
    title: title('Portfolio & Case Studies'),
    description:
      'Concept projects that show how Tech26 approaches real business problems — from accounting automation to freight portals.',
    priority: 0.7,
  },
  technologies: {
    path: paths.technologies,
    title: title('Technologies — Our Engineering Stack'),
    description:
      'React, Next.js, Node.js, Spring Boot, Python, Flutter, PostgreSQL, AWS, Azure, Docker, Kubernetes and AI models including OpenAI, Claude and Gemini.',
    priority: 0.6,
  },
  careers: {
    path: paths.careers,
    title: title('Careers — Build What’s Next With Us'),
    description:
      'Join Tech26 to build software across industries. Areas we hire in, how we work and how to apply.',
    priority: 0.5,
  },
  insights: {
    path: paths.insights,
    title: title('Insights — Engineering, AI & Digital Transformation'),
    description:
      'Practical articles on software engineering, artificial intelligence, digital transformation, business automation, cloud and technology trends.',
    priority: 0.7,
  },
  contact: {
    path: paths.contact,
    title: title('Contact Us — Start Your Project'),
    description:
      'Tell the Tech26 team about your project. Share your goals and timeline, and we will reply with clear next steps.',
    priority: 0.9,
  },
  privacy: {
    path: paths.privacy,
    title: title('Privacy Policy'),
    description:
      'How Tech26 collects, uses and protects information submitted through this website.',
    priority: 0.2,
  },
  terms: {
    path: paths.terms,
    title: title('Terms and Conditions'),
    description: 'Terms governing the use of the Tech26 website.',
    priority: 0.2,
  },
  notFound: {
    path: '/404',
    title: title('Page Not Found'),
    description: 'The page you are looking for does not exist.',
    noindex: true,
  },
}

export function serviceMeta(service) {
  const path = paths.service(service.slug)
  return {
    path,
    title: title(service.title),
    description: `${service.short} ${service.summary}`.slice(0, 158).replace(/\s+\S*$/, '…'),
    jsonLd: [
      serviceSchema(service, path),
      breadcrumbSchema([
        { label: 'Home', to: paths.home },
        { label: 'Services', to: paths.services },
        { label: service.title, to: path },
      ]),
    ],
    priority: 0.8,
  }
}

export function caseStudyMeta(study) {
  return {
    path: paths.caseStudy(study.slug),
    title: title(`${study.name} — Demo Case Study`),
    description: `Demo project: ${study.tagline}`,
    priority: 0.5,
  }
}

export function articleMeta(article) {
  const path = paths.article(article.slug)
  return {
    path,
    title: title(article.title),
    description: article.excerpt,
    type: 'article',
    jsonLd: [articleSchema(article, path)],
    priority: 0.6,
  }
}
