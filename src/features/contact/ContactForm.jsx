import { useCallback, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CheckIcon, CircleAlertIcon, InfoIcon, LoaderCircleIcon, MailIcon } from 'lucide-react'
import Button from '@/components/ui/Button.jsx'
import { Field, Select, TextArea, TextInput } from './FormField.jsx'
import Turnstile from './Turnstile.jsx'
import { contactDefaults, contactSchema } from './contactSchema.js'
import { budgetOptions, serviceOptions, timelineOptions } from '@/data/contact.js'
import { getProduct } from '@/data/products.js'
import { contact, integrations } from '@/config/site.js'
import { useTheme } from '@/hooks/useTheme.js'
import {
  buildInquiryPayload,
  buildMailtoLink,
  formatInquiryText,
  submitInquiry,
} from '@/services/contactService.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

const MIN_FILL_TIME_MS = 2500

function usePrefill() {
  const [params] = useSearchParams()
  return useMemo(() => {
    const service = params.get('service')
    const product = getProduct(params.get('product') ?? '')
    const validService = serviceOptions.some((option) => option.value === service)
    return {
      ...contactDefaults,
      service: product ? 'product-enquiry' : validService ? service : '',
      description: product ? `I’m interested in the planned ${product.name}. ` : '',
    }
  }, [params])
}

/**
 * Project inquiry form. With VITE_CONTACT_ENDPOINT configured it posts JSON
 * to that endpoint; without one it says so plainly and hands the inquiry to
 * the visitor's email app instead — it never pretends a submission succeeded.
 */
export default function ContactForm() {
  const endpoint = integrations.contactEndpoint
  const siteKey = integrations.turnstileSiteKey
  const connected = Boolean(endpoint)
  const { theme } = useTheme()
  const defaultValues = usePrefill()
  const startedAt = useRef(Date.now())
  const honeypotRef = useRef(null)

  const [status, setStatus] = useState({ state: 'idle' })
  const [turnstileToken, setTurnstileToken] = useState('')
  const [copied, setCopied] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema), defaultValues, mode: 'onTouched' })

  const onTurnstileError = useCallback(
    (error) => setStatus({ state: 'error', message: error.message }),
    [],
  )

  const onSubmit = async (values) => {
    // Simple bot checks: a hidden field people never fill and a minimum fill time.
    if (honeypotRef.current?.value) return
    if (Date.now() - startedAt.current < MIN_FILL_TIME_MS) {
      setStatus({
        state: 'error',
        message: 'That was very fast. Review your details and send again.',
      })
      return
    }

    if (!connected) {
      window.location.href = buildMailtoLink(contact.email, values)
      setStatus({ state: 'mailto', values })
      return
    }

    if (siteKey && !turnstileToken) {
      setStatus({ state: 'error', message: 'Complete the spam-protection check, then send again.' })
      return
    }

    setStatus({ state: 'submitting' })
    try {
      await submitInquiry(endpoint, buildInquiryPayload(values, { turnstileToken }))
      setStatus({ state: 'success', name: values.fullName.split(' ')[0], email: values.email })
      reset(contactDefaults)
    } catch (error) {
      setStatus({ state: 'error', message: error.message })
    }
  }

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(formatInquiryText(status.values ?? getValues()))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (status.state === 'success') {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[1.75rem] border border-line bg-surface p-8 sm:p-12"
      >
        <span className="grid size-12 place-items-center rounded-full bg-primary text-white">
          <CheckIcon aria-hidden="true" className="size-6" />
        </span>
        <h2 className="mt-6 text-h3 font-semibold">Inquiry sent. Thank you, {status.name}.</h2>
        <p className="mt-3 max-w-[48ch] text-muted">
          We’ve received your project details and will reply to {status.email}.
        </p>
        <Button className="mt-8" variant="secondary" onClick={() => setStatus({ state: 'idle' })}>
          Send another inquiry
        </Button>
      </motion.div>
    )
  }

  const submitting = isSubmitting || status.state === 'submitting'
  const fieldProps = (name) => ({ id: `contact-${name}`, error: errors[name]?.message })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-describedby="form-connection"
      className="space-y-6"
    >
      <div
        id="form-connection"
        role="note"
        className={cn(
          'flex gap-3 rounded-2xl border p-4 text-sm',
          connected ? 'border-line text-muted' : 'border-violet/40 bg-violet/8 text-fg',
        )}
      >
        <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
        {connected ? (
          <p>
            Fields marked optional can be left empty. Everything else helps us reply with useful
            next steps.
          </p>
        ) : (
          <p>
            <strong className="font-semibold">Online submission isn’t connected yet.</strong> When
            you continue, your email app opens with this inquiry filled in, addressed to{' '}
            <a className="underline underline-offset-2" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" {...fieldProps('fullName')}>
          <TextInput autoComplete="name" {...fieldProps('fullName')} {...register('fullName')} />
        </Field>
        <Field label="Company name" optional {...fieldProps('company')}>
          <TextInput
            autoComplete="organization"
            {...fieldProps('company')}
            {...register('company')}
          />
        </Field>
        <Field label="Business email" {...fieldProps('email')}>
          <TextInput
            type="email"
            inputMode="email"
            autoComplete="email"
            {...fieldProps('email')}
            {...register('email')}
          />
        </Field>
        <Field
          label="Phone number"
          optional
          hint="Include your country code, for example +91."
          {...fieldProps('phone')}
        >
          <TextInput
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            hint="Include your country code, for example +91."
            {...fieldProps('phone')}
            {...register('phone')}
          />
        </Field>
        <Field label="Country" {...fieldProps('country')}>
          <TextInput
            autoComplete="country-name"
            {...fieldProps('country')}
            {...register('country')}
          />
        </Field>
        <Field label="Required service" {...fieldProps('service')}>
          <Select
            options={serviceOptions}
            placeholder="Choose a service"
            {...fieldProps('service')}
            {...register('service')}
          />
        </Field>
        <Field label="Estimated budget" {...fieldProps('budget')}>
          <Select
            options={budgetOptions}
            placeholder="Choose a range"
            {...fieldProps('budget')}
            {...register('budget')}
          />
        </Field>
        <Field label="Project timeline" {...fieldProps('timeline')}>
          <Select
            options={timelineOptions}
            placeholder="Choose a timeline"
            {...fieldProps('timeline')}
            {...register('timeline')}
          />
        </Field>
        <Field
          label="Project description"
          className="md:col-span-2"
          hint="What are you building, who is it for, and what does success look like?"
          {...fieldProps('description')}
        >
          <TextArea
            hint="What are you building, who is it for, and what does success look like?"
            {...fieldProps('description')}
            {...register('description')}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          ref={honeypotRef}
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            id="contact-consent"
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            className="mt-0.5 size-4 shrink-0 accent-[var(--c-accent)]"
            {...register('consent')}
          />
          <span>
            I agree that Tech26 may use these details to respond to my inquiry, as described in the{' '}
            <Link to={paths.privacy} className="text-fg underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p
            id="contact-consent-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-danger"
          >
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {connected && siteKey ? (
        <Turnstile
          siteKey={siteKey}
          theme={theme}
          onToken={setTurnstileToken}
          onError={onTurnstileError}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" size="lg" disabled={submitting} aria-disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircleIcon aria-hidden="true" className="size-4 animate-spin" />
              Sending inquiry
            </>
          ) : connected ? (
            'Send inquiry'
          ) : (
            <>
              <MailIcon aria-hidden="true" className="size-4" />
              Continue in your email app
            </>
          )}
        </Button>
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {status.state === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 rounded-2xl border border-danger/50 p-4 text-sm"
            >
              <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
              <p>
                <strong className="font-semibold">Your inquiry wasn’t sent.</strong>{' '}
                {status.message} You can also email us at{' '}
                <a className="underline underline-offset-2" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                .
              </p>
            </motion.div>
          ) : null}
          {status.state === 'mailto' ? (
            <motion.div
              key="mailto"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-line bg-surface p-5 text-sm"
            >
              <p>
                <strong className="font-semibold">Your email app should now be open</strong> with
                the inquiry filled in. Press send there to reach us. If nothing opened, copy the
                inquiry and email it to{' '}
                <a className="underline underline-offset-2" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={copyInquiry}
                data-cursor="stick"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-medium"
              >
                {copied ? <CheckIcon aria-hidden="true" className="size-4 text-accent" /> : null}
                {copied ? 'Inquiry copied' : 'Copy inquiry text'}
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  )
}
