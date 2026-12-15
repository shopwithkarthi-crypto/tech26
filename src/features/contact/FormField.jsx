import { forwardRef } from 'react'
import { ChevronDownIcon } from 'lucide-react'
import { cn } from '@/utils/cn.js'

const control =
  'w-full rounded-xl border bg-surface px-4 text-[0.95rem] text-fg placeholder:text-faint transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:outline-none focus:border-accent focus:shadow-[0_0_0_3px_var(--c-glow)]'

/** Label, control slot, hint and error message wired together for assistive tech. */
export function Field({ id, label, optional, hint, error, className, children }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium">
        <span>{label}</span>
        {optional ? <span className="text-xs font-normal text-muted">Optional</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const describedBy = (id, error, hint) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined)

export const TextInput = forwardRef(function TextInput(
  { id, error, hint, className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      id={id}
      aria-invalid={error ? 'true' : 'false'}
      aria-describedby={describedBy(id, error, hint)}
      className={cn(control, 'h-12', error ? 'border-danger' : 'border-line', className)}
      {...props}
    />
  )
})

export const TextArea = forwardRef(function TextArea(
  { id, error, hint, className, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      id={id}
      aria-invalid={error ? 'true' : 'false'}
      aria-describedby={describedBy(id, error, hint)}
      className={cn(
        control,
        'min-h-40 resize-y py-3',
        error ? 'border-danger' : 'border-line',
        className,
      )}
      {...props}
    />
  )
})

export const Select = forwardRef(function Select(
  { id, error, hint, options, placeholder, className, ...props },
  ref,
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        id={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          control,
          'h-12 appearance-none pr-10',
          error ? 'border-danger' : 'border-line',
          className,
        )}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
      />
    </div>
  )
})
