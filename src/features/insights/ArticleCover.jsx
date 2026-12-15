import { getCategory } from '@/data/articles.js'
import { cn } from '@/utils/cn.js'

/**
 * Typographic article cover: the category's alphabet letter set large over
 * a fine grid — consistent, original and free of stock imagery.
 */
export default function ArticleCover({ article, className, size = 'md' }) {
  const category = getCategory(article.category)
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative isolate overflow-hidden rounded-[1.25rem] border border-line bg-surface',
        className,
      )}
    >
      <div className="hairline-grid absolute inset-0 -z-10 opacity-60 [background-size:28px_28px]" />
      <div className="absolute -right-10 -top-16 -z-10 size-48 rounded-full bg-[radial-gradient(circle,var(--c-glow),transparent_70%)]" />
      <span
        className={cn(
          'absolute bottom-[-0.12em] right-4 font-display font-bold leading-none tracking-[-0.06em] text-gradient',
          size === 'lg' ? 'text-[clamp(8rem,20vw,16rem)]' : 'text-[7.5rem]',
        )}
      >
        {category?.letter}
      </span>
      <span className="absolute left-4 top-4 font-mono text-[11px] text-muted">
        {category?.name}
      </span>
    </div>
  )
}
