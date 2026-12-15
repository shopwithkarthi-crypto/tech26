import SectionHeading from '@/components/ui/SectionHeading.jsx'
import ArticleCard from '@/features/insights/ArticleCard.jsx'
import { articles } from '@/data/articles.js'
import { paths } from '@/routes/paths.js'

export default function InsightsSection() {
  return (
    <section aria-labelledby="insights-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="insights-title"
          title="Insights"
          lede="Practical notes on engineering, AI and running technology projects well."
          link={{ to: paths.insights, label: 'Read all insights' }}
        />
        <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
