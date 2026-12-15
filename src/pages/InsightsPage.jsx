import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Seo from '@/components/common/Seo.jsx'
import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import PageHero from '@/components/ui/PageHero.jsx'
import ArticleCard from '@/features/insights/ArticleCard.jsx'
import { articleCategories, articles } from '@/data/articles.js'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

export default function InsightsPage() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('category')
  const active = articleCategories.some((category) => category.id === requested) ? requested : 'all'
  const visible =
    active === 'all' ? articles : articles.filter((article) => article.category === active)

  const choose = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const filters = [{ id: 'all', name: 'All' }, ...articleCategories]

  return (
    <>
      <Seo {...pageMeta.insights} />
      <PageHero
        letter="K"
        title="Insights."
        lede="Practical writing on software engineering, AI, digital transformation and running technology projects well."
        breadcrumbs={[
          { label: 'Home', to: paths.home },
          { label: 'Insights', to: paths.insights },
        ]}
      />

      <section aria-label="Articles" className="border-t border-line pb-24 pt-12">
        <div className="shell">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active === filter.id}
                onClick={() => choose(filter.id)}
                data-cursor="stick"
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active === filter.id
                    ? 'border-fg bg-fg text-bg'
                    : 'border-line text-muted hover:border-line-strong hover:text-fg',
                )}
              >
                {filter.name}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            {visible.length} {visible.length === 1 ? 'article' : 'articles'} shown
          </p>

          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((article) => (
                <motion.li
                  key={article.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ArticleCard article={article} headingLevel="h2" />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {visible.length === 0 ? (
            <div className="mt-12 rounded-[1.5rem] border border-line p-10 text-center">
              <p className="text-lead">No articles in this category yet.</p>
              <button
                type="button"
                onClick={() => choose('all')}
                className="mt-4 font-medium text-accent"
              >
                Show all articles
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
