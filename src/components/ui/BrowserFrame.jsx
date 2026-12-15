import { cn } from '@/utils/cn.js'

/** Minimal browser chrome around interface mockups. */
export default function BrowserFrame({ url = 'app.tech26', children, className }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.1rem] border border-line-strong bg-surface shadow-[0_40px_120px_-40px_rgb(0_0_0/0.55)]',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
        </span>
        <span className="mx-auto w-full max-w-[16rem] truncate rounded-md bg-bg/60 px-3 py-1 text-center font-mono text-[10px] text-faint">
          {url}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}
