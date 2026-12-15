import { Link } from 'react-router-dom'
import ArticleCover from './ArticleCover.jsx'
import { getCategory } from '@/data/articles.js'
import { paths } from '@/routes/paths.js'

export default function ArticleCard({ article, headingLevel = 'h3' }) {
  const Heading = headingLevel
  const category = getCategory(article.category)

  return (
    <article className="group relative flex h-full flex-col">
      <ArticleCover
        article={article}
        className="aspect-[16/11] transition-[border-color] duration-500 group-hover:border-line-strong"
      />
      <p className="mt-5 text-sm text-muted">
        {category?.name}
        <span aria-hidden="true" className="mx-2 text-faint">
          /
        </span>
        {article.readingTime} min read
      </p>
      <Heading className="mt-2 text-xl font-semibold tracking-[-0.02em]">
        <Link
          to={paths.article(article.slug)}
          data-cursor="Read"
          className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm text-muted">{article.excerpt}</p>
    </article>
  )
}
