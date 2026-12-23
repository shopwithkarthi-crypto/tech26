import { createElement } from 'react'
import {
  MARK_FOLD,
  MARK_RADIUS,
  MARK_SIZE,
  MARK_STROKE,
  productMarks,
} from '@/assets/brands/productMarks.js'
import { productStyle } from '@/data/productIndex.js'
import { cn } from '@/utils/cn.js'

const GLYPH = '#FFFFFF'

function Shape({ shape }) {
  const { type, fill, ...attributes } = shape
  return createElement(type, {
    ...attributes,
    ...(fill ? { fill: GLYPH, stroke: 'none' } : {}),
  })
}

/**
 * The product's mark: a tile in its accent with a folded corner and a line
 * glyph. It looks the same on both themes. Decorative unless `title` is set.
 */
export function ProductMark({ product, className = 'size-10', title }) {
  const shapes = productMarks[product.logo.mark]
  return (
    <svg
      viewBox={`0 0 ${MARK_SIZE} ${MARK_SIZE}`}
      className={cn('block shrink-0', className)}
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': 'true' })}
    >
      <rect width={MARK_SIZE} height={MARK_SIZE} rx={MARK_RADIUS} fill={product.theme.accent} />
      <path d={MARK_FOLD} fill={GLYPH} fillOpacity="0.2" />
      {shapes ? (
        <g
          fill="none"
          stroke={GLYPH}
          strokeWidth={MARK_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {shapes.map((shape, index) => (
            <Shape key={index} shape={shape} />
          ))}
        </g>
      ) : (
        // A product without a drawn mark yet shows its initial.
        <text
          x="24"
          y="31.5"
          textAnchor="middle"
          fill={GLYPH}
          fontFamily="var(--font-display)"
          fontSize="22"
          fontWeight="600"
        >
          {product.letter}
        </text>
      )}
    </svg>
  )
}

const sizes = {
  sm: { mark: 'size-7', text: 'text-[1.05rem]', gap: 'gap-2' },
  md: { mark: 'size-9', text: 'text-[1.3rem]', gap: 'gap-2.5' },
  lg: { mark: 'size-12 sm:size-14', text: 'text-[1.75rem] sm:text-[2.1rem]', gap: 'gap-3.5' },
}

/**
 * Mark plus wordmark. The name is set in the site's display face with "26"
 * in the product's accent, as "26" is in the Tech26 logo. The "26" uses the
 * theme-adjusted accent, so it stays readable on light and dark.
 */
export default function ProductLogo({ product, size = 'md', className, as = 'span' }) {
  const scale = sizes[size] ?? sizes.md
  return createElement(
    as,
    {
      className: cn('product-scope inline-flex items-center', scale.gap, className),
      style: productStyle(product),
    },
    <ProductMark product={product} className={scale.mark} />,
    // One name for the wordmark: some screen readers would otherwise read the
    // coloured "26" as a separate word.
    <span
      role="img"
      aria-label={product.name}
      className={cn(
        'font-display font-semibold leading-none tracking-[-0.035em] text-fg',
        scale.text,
      )}
    >
      {product.wordmark[0]}
      <span className="text-product-ink">{product.wordmark[1]}</span>
    </span>,
  )
}
