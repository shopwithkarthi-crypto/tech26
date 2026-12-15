import { cn } from '@/utils/cn.js'

/**
 * Infinite CSS marquee. Content is rendered twice and the track moves by half
 * its width, so the loop is seamless. Hover pauses it; reduced motion stops it.
 */
export default function Marquee({ children, reverse = false, duration = 48, className, label }) {
  return (
    <div
      className={cn(
        'group/marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]',
        className,
      )}
      role={label ? 'region' : undefined}
      aria-label={label}
    >
      <div
        className="flex w-max shrink-0 animate-marquee group-hover/marquee:[animation-play-state:paused]"
        style={{
          '--marquee-duration': `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
