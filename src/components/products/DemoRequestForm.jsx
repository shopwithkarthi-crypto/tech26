import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckIcon, CopyIcon, MailIcon, PencilIcon } from 'lucide-react'
import WhatsAppIcon from '@/components/common/WhatsAppIcon.jsx'
import { contact } from '@/config/site.js'
import {
  getProductSummary as getProduct,
  productIndex as products,
  productStyle,
} from '@/data/productIndex.js'
import {
  NOT_SURE,
  REQUIREMENTS_MAX,
  demoRequestLinks,
  demoRequestText,
  emptyDemoRequest,
  validateDemoRequest,
} from '@/utils/demoRequest.js'
import { openInNewTab, openMailto } from '@/utils/openLink.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

const fieldOrder = ['fullName', 'company', 'email', 'mobile', 'product', 'requirements']

const inputClass =
  'block w-full rounded-xl border bg-surface px-4 text-[0.95rem] text-fg placeholder:text-faint transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:outline-none focus:border-product focus:shadow-[0_0_0_3px_var(--p-glow,rgb(67_136_255/0.25))]'

function Field({ id, label, hint, error, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-medium">
        {label}
        {optional ? <span className="text-xs font-normal text-muted">Optional</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

/**
 * The demo request form, used inline and in the dialog. Valid requests open
 * in the visitor's email app or WhatsApp, ready to send; the confirmation
 * says exactly that, because the site itself does not send anything.
 */
export default function DemoRequestForm({ initialProduct = '', onClose, className }) {
  const uid = useId()
  const formRef = useRef(null)
  const statusRef = useRef(null)
  const editing = useRef(false)
  const [values, setValues] = useState(() => emptyDemoRequest(initialProduct))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' })
  const [copied, setCopied] = useState('')
  const product = getProduct(values.product)
  const id = (name) => `${uid}-${name}`

  // Re-check a field the visitor is correcting, so its error clears as soon as it is fixed.
  const update = (name) => (event) => {
    const next = { ...values, [name]: event.target.value }
    setValues(next)
    if (errors[name]) {
      const fieldError = validateDemoRequest(next)[name]
      setErrors((current) => ({ ...current, [name]: fieldError }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const channel = event.nativeEvent.submitter?.value === 'whatsapp' ? 'whatsapp' : 'email'
    const found = validateDemoRequest(values)
    setErrors(found)
    const firstInvalid = fieldOrder.find((name) => found[name])
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const links = demoRequestLinks(values)
    // Open the other app inside the click itself, or browsers block it.
    if (channel === 'whatsapp') {
      if (!openInNewTab(links.whatsapp)) {
        setStatus({ state: 'blocked', channel, links })
        return
      }
    } else {
      openMailto(links.email)
    }
    setStatus({ state: 'opening', channel, links })
  }

  // The page loses focus when the email app or WhatsApp tab takes over. That
  // is the only signal there is; without it the visitor gets the fallbacks.
  useEffect(() => {
    if (status.state !== 'opening') return undefined
    const confirm = () =>
      setStatus((current) => ({ ...current, state: 'handed-off', confirmed: true }))
    const onVisibility = () => document.visibilityState === 'hidden' && confirm()
    const timer = window.setTimeout(
      () => setStatus((current) => ({ ...current, state: 'handed-off', confirmed: false })),
      1600,
    )
    window.addEventListener('blur', confirm)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('blur', confirm)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [status.state])

  // Keep keyboard focus in place as the view changes: the button that was
  // pressed disappears when the confirmation replaces the form, and the
  // fields come back when the visitor edits the request.
  useEffect(() => {
    if (status.state === 'idle') {
      if (editing.current) formRef.current?.querySelector('[name="fullName"]')?.focus()
      editing.current = false
      return
    }
    const heading = statusRef.current?.querySelector('h3')
    ;(heading ?? statusRef.current)?.focus()
  }, [status.state])

  const editRequest = () => {
    editing.current = true
    setCopied('')
    setStatus({ state: 'idle' })
  }

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(demoRequestText(values))
      setCopied('Copied. Paste it into an email or chat to us.')
    } catch {
      setCopied(`Copying is not available here. Email us at ${contact.email}.`)
    }
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const appName = status.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'

  if (status.state === 'opening' || status.state === 'handed-off' || status.state === 'blocked') {
    const href = status.channel === 'whatsapp' ? status.links.whatsapp : status.links.email
    const external = status.channel === 'whatsapp'
    return (
      <div
        className={cn(product && 'product-scope', 'outline-none', className)}
        style={product ? productStyle(product) : undefined}
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
      >
        {status.state === 'opening' ? (
          <div className="flex items-center gap-3 py-6">
            <span
              aria-hidden="true"
              className="size-5 animate-spin rounded-full border-2 border-line-strong border-t-product"
            />
            <p className="font-medium">Opening {appName}…</p>
          </div>
        ) : (
          <div>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-11 place-items-center rounded-full',
                status.state === 'blocked'
                  ? 'bg-danger/15 text-danger'
                  : 'bg-product text-on-product',
              )}
            >
              {status.state === 'blocked' ? '!' : <CheckIcon className="size-5" />}
            </span>
            <h3 tabIndex={-1} className="mt-5 text-h3 font-semibold outline-none">
              {status.state === 'blocked'
                ? 'WhatsApp did not open'
                : `Your request is ready in ${appName}`}
            </h3>
            <p className="mt-3 max-w-[48ch] text-muted">
              {status.state === 'blocked'
                ? 'Your browser may have blocked the new tab. Use the button below to open WhatsApp with your request.'
                : `Press send in ${appName} to reach the Tech26 team. Nothing is sent until you do.`}
              {status.state === 'handed-off' && !status.confirmed
                ? ` If ${appName} did not open, use the button below or copy your request.`
                : ''}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={href}
                data-cursor="stick"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-product px-6 font-medium text-on-product transition-[filter] hover:brightness-110"
              >
                {status.channel === 'whatsapp' ? (
                  <WhatsAppIcon className="size-4" />
                ) : (
                  <MailIcon aria-hidden="true" className="size-4" />
                )}
                {status.channel === 'whatsapp' ? 'Open WhatsApp' : 'Open email'}
                {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
              <button
                type="button"
                onClick={copyRequest}
                data-cursor="stick"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors hover:bg-fg/5"
              >
                <CopyIcon aria-hidden="true" className="size-4" />
                Copy request
              </button>
              <button
                type="button"
                onClick={editRequest}
                data-cursor="stick"
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 font-medium text-muted transition-colors hover:text-fg"
              >
                <PencilIcon aria-hidden="true" className="size-4" />
                Edit request
              </button>
            </div>
            {copied ? <p className="mt-4 text-sm text-muted">{copied}</p> : null}
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className="mt-8 text-sm font-medium text-fg underline underline-offset-4"
              >
                Close
              </button>
            ) : null}
          </div>
        )}
      </div>
    )
  }

  const describedBy = (name, hint = false) =>
    [hint && `${id(name)}-hint`, errors[name] && `${id(name)}-error`].filter(Boolean).join(' ') ||
    undefined
  const fieldProps = (name, hint) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: update(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': describedBy(name, hint),
  })
  const border = (name) => (errors[name] ? 'border-danger' : 'border-line-strong')

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className={cn(product && 'product-scope', className)}
      style={product ? productStyle(product) : undefined}
    >
      <p aria-live="polite" className={cn('text-sm', errorCount ? 'mb-6 text-danger' : 'sr-only')}>
        {errorCount
          ? `Check ${errorCount === 1 ? 'one field' : `${errorCount} fields`} below to continue.`
          : ''}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id('fullName')} label="Full name" error={errors.fullName}>
          <input
            {...fieldProps('fullName')}
            type="text"
            autoComplete="name"
            required
            className={cn(inputClass, border('fullName'), 'h-12')}
          />
        </Field>
        <Field id={id('company')} label="Company name" optional error={errors.company}>
          <input
            {...fieldProps('company')}
            type="text"
            autoComplete="organization"
            className={cn(inputClass, border('company'), 'h-12')}
          />
        </Field>
        <Field id={id('email')} label="Email" error={errors.email}>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className={cn(inputClass, border('email'), 'h-12')}
          />
        </Field>
        <Field id={id('mobile')} label="Mobile number" error={errors.mobile}>
          <input
            {...fieldProps('mobile')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            required
            className={cn(inputClass, border('mobile'), 'h-12')}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id={id('product')} label="Interested product" error={errors.product}>
            <select
              {...fieldProps('product')}
              required
              className={cn(
                inputClass,
                border('product'),
                'h-12 appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10',
              )}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="" disabled>
                Choose a product
              </option>
              {products.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}: {item.shortCategory}
                </option>
              ))}
              <option value={NOT_SURE}>Not sure yet</option>
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id={id('requirements')}
            label="Business requirements"
            optional
            hint="What you want to improve, how many users or branches, and the software you use today."
            error={errors.requirements}
          >
            <textarea
              {...fieldProps('requirements', true)}
              rows={4}
              maxLength={REQUIREMENTS_MAX}
              className={cn(inputClass, border('requirements'), 'resize-y py-3 leading-relaxed')}
            />
          </Field>
          <p className="mt-1.5 text-right text-xs text-muted" aria-hidden="true">
            {values.requirements.length} / {REQUIREMENTS_MAX}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          value="email"
          data-cursor="stick"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-product px-6 font-medium text-on-product transition-[filter] duration-300 hover:brightness-110"
        >
          <MailIcon aria-hidden="true" className="size-4" />
          Send by email
        </button>
        {contact.whatsapp ? (
          <button
            type="submit"
            value="whatsapp"
            data-cursor="stick"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors duration-300 hover:border-fg/50 hover:bg-fg/5"
          >
            <WhatsAppIcon className="size-4" />
            Send on WhatsApp
          </button>
        ) : null}
      </div>
      <p className="mt-4 max-w-[56ch] text-xs text-muted">
        Your request opens in your email app or WhatsApp, ready to send. Nothing is sent until you
        press send there. See our{' '}
        <Link
          to={paths.privacy}
          onClick={onClose}
          className="underline underline-offset-2 hover:text-fg"
        >
          privacy policy
        </Link>
        .
      </p>
    </form>
  )
}
