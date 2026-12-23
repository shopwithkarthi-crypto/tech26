import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from 'lucide-react'
import Magnetic from '@/components/animations/Magnetic.jsx'
import { cn } from '@/utils/cn.js'

const base =
  'group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-expo disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'bg-primary text-white shadow-[0_0_0_1px_rgb(67_136_255/0.35),0_14px_40px_-14px_rgb(37_99_235/0.75)] hover:bg-electric',
  // The product's accent, inside a `.product-scope` (blue elsewhere).
  product:
    'bg-product text-on-product shadow-[0_14px_40px_-18px_var(--p-accent)] hover:brightness-110 transition-[filter,box-shadow]',
  secondary: 'border border-line-strong text-fg hover:border-fg/50 hover:bg-fg/5',
  inverse: 'bg-fg text-bg hover:bg-fg/85',
  ghost: 'text-fg underline-offset-4 hover:text-accent',
}

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-7 text-base',
}

/**
 * Polymorphic button: renders a router <Link> for `to`, an <a> for `href`
 * and a <button> otherwise. `magnetic` adds the pointer-follow effect.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  magnetic = false,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-[1.1em] transition-transform duration-300 ease-out-expo group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      ) : null}
    </>
  )

  let element
  if (to) {
    element = (
      <Link to={to} className={classes} data-cursor="stick" {...props}>
        {content}
      </Link>
    )
  } else if (href) {
    const external = /^https?:\/\//.test(href)
    element = (
      <a
        href={href}
        className={classes}
        data-cursor="stick"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    )
  } else {
    element = (
      <button type="button" className={classes} data-cursor="stick" {...props}>
        {content}
      </button>
    )
  }

  return magnetic ? <Magnetic>{element}</Magnetic> : element
}
