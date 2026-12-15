import { Link, useParams } from 'react-router-dom'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx'
import SplitText from '@/components/animations/SplitText.jsx'
import ArticleCover from '@/features/insights/ArticleCover.jsx'
import ArticleCard from '@/features/insights/ArticleCard.jsx'
import { articles, getArticle, getCategory } from '@/data/articles.js'
import { articleMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { NotFoundView } from './NotFoundPage.jsx'

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-14 text-h3 font-semibold">{block.text}</h2>
    case 'list':
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4">
              <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="my-12 border-l-2 border-accent pl-6 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-fg">
          {block.text}
        </blockquote>
      )
    default:
      return <p className="mt-6">{block.text}</p>
  }
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFoundView />

  const category = getCategory(article.category)
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3)

  return (
    <>
      <Seo {...articleMeta(article)} />
      <article>
        <header className="pb-14 pt-36 md:pt-44">
          <div className="shell">
            <Breadcrumbs
              items={[
                { label: 'Home', to: paths.home },
                { label: 'Insights', to: paths.insights },
                { label: article.title, to: paths.article(article.slug) },
              ]}
              className="mb-10"
            />
            <p className="text-sm text-muted">
              <Link
                to={`${paths.insights}?category=${article.category}`}
                className="text-accent hover:underline"
              >
                {category?.name}
              </Link>
              <span aria-hidden="true" className="mx-2 text-faint">
                /
              </span>
              {article.readingTime} min read
            </p>
            <h1 className="mt-5 max-w-[20ch] text-h1 font-semibold">
              <SplitText text={article.title} trigger="mount" />
            </h1>
            <p className="mt-8 max-w-[56ch] text-lead text-muted">{article.excerpt}</p>
            <p className="mt-6 text-sm text-muted">By {article.author}</p>
          </div>
        </header>

        <div className="shell">
          <ArticleCover
            article={article}
            size="lg"
            className="aspect-[16/10] sm:aspect-[21/9] sm:min-h-56"
          />
        </div>

        <div className="shell">
          <div className="mx-auto max-w-[68ch] py-16 text-[1.125rem] leading-[1.75] text-fg/90 md:py-24">
            {article.body.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>
        </div>
      </article>

      <section aria-labelledby="related-articles" className="section-y border-t border-line">
        <div className="shell">
          <h2 id="related-articles" className="text-h3 font-semibold">
            Keep reading
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ArticleCard article={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
