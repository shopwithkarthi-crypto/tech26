/** Lightweight placeholder while a route chunk loads. */
export default function PageLoader() {
  return (
    <div
      className="flex min-h-[100svh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading page</span>
      <span aria-hidden="true" className="relative block h-px w-40 overflow-hidden bg-line">
        <span className="absolute inset-y-0 left-0 w-1/3 animate-[loader_1.1s_var(--ease-in-out-quart)_infinite] bg-accent" />
      </span>
    </div>
  )
}
