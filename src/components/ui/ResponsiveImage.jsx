import { cn } from '@/utils/cn.js'

/**
 * Responsive, modern-format image for photography or screenshots.
 *
 * Pass a base path and the widths you exported; the component expects files
 * named `${src}-${width}.{avif,webp,jpg}` (for example `team-800.avif`) and
 * lets the browser choose the best format and size.
 *
 * <ResponsiveImage src="/images/office" widths={[640, 1280]} alt="…" width={1280} height={720} />
 */
export default function ResponsiveImage({
  src,
  widths = [640, 1280, 1920],
  sizes = '100vw',
  alt,
  width,
  height,
  priority = false,
  className,
}) {
  const srcSet = (extension) => widths.map((w) => `${src}-${w}.${extension} ${w}w`).join(', ')
  const fallback = `${src}-${widths[Math.min(1, widths.length - 1)]}.jpg`

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={fallback}
        srcSet={srcSet('jpg')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('h-auto max-w-full', className)}
      />
    </picture>
  )
}
