import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertIcon, CheckIcon } from './icons'
import { buttonClass } from './buttonClass'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY ?? '').trim()
const REQUEST_TIMEOUT_MS = 15_000
const MESSAGE_MAX = 5000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>
type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent'; name: string }
  | { state: 'error'; message: string }

const EMPTY: Values = { name: '', email: '', message: '' }
const FIELD_ORDER: Field[] = ['name', 'email', 'message']

function validate(values: Values): Errors {
  const errors: Errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (name.length < 2) errors.name = 'Enter your name.'
  else if (name.length > 100) errors.name = 'Keep your name under 100 characters.'

  if (!email) errors.email = 'Enter your email address so I can reply.'
  else if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = 'Enter an email address like name@example.com.'

  if (message.length < 10) errors.message = 'Write a message of at least 10 characters.'
  else if (message.length > MESSAGE_MAX) errors.message = `Keep the message under ${MESSAGE_MAX.toLocaleString()} characters.`

  return errors
}

export function ContactForm() {
  const uid = useId()
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const honeypotRef = useRef<HTMLInputElement>(null)
  const fieldRefs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }

  const sending = status.state === 'sending'
  const id = (field: string) => `${uid}-${field}`

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    // After the first submit attempt, re-check as the person types so errors clear.
    if (submitted) setErrors(validate(next))
    if (status.state === 'sent' || status.state === 'error') setStatus({ state: 'idle' })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setSubmitted(true)

    const found = validate(values)
    setErrors(found)
    const firstInvalid = FIELD_ORDER.find((field) => found[field])
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    // Honeypot: real people never see or tick this box. Bots that do get a
    // fake success so they don't retry.
    if (honeypotRef.current?.checked) {
      setStatus({ state: 'sent', name: values.name.trim() })
      setValues(EMPTY)
      setSubmitted(false)
      return
    }

    if (!ACCESS_KEY) {
      setStatus({
        state: 'error',
        message: "The contact form isn't set up yet. Use the Email me button below instead.",
      })
      return
    }

    setStatus({ state: 'sending' })
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const name = values.name.trim()
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: 'Portfolio contact form',
          name,
          email: values.email.trim(),
          message: values.message.trim(),
          botcheck: false,
        }),
        signal: controller.signal,
      })
      const data: { success?: boolean; message?: string } | null = await response.json().catch(() => null)

      if (response.ok && data?.success) {
        setStatus({ state: 'sent', name })
        setValues(EMPTY)
        setErrors({})
        setSubmitted(false)
      } else {
        setStatus({
          state: 'error',
          message: `The message didn't send${data?.message ? ` (${data.message})` : ''}. Try again, or use the Email me button below.`,
        })
      }
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === 'AbortError'
      setStatus({
        state: 'error',
        message: timedOut
          ? 'The form took too long to respond. Check your connection and try again, or use the Email me button below.'
          : "The message couldn't reach the server. Check your connection and try again, or use the Email me button below.",
      })
    } finally {
      window.clearTimeout(timeout)
    }
  }

  const inputClass = 'nb-input px-3.5 py-2.5 text-[1rem] leading-normal'

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="mt-2 flex items-center gap-1.5 text-[0.88rem] font-medium text-clay-ink">
        <AlertIcon width={15} height={15} className="shrink-0" />
        {errors[field]}
      </p>
    ) : null

  return (
    <form noValidate onSubmit={handleSubmit} className="nb-card p-5 sm:p-7" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className="mb-1.5 block text-[0.92rem] font-semibold text-ink">
            Name
          </label>
          <input
            ref={fieldRefs.name}
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            value={values.name}
            onChange={handleChange}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? id('name-error') : undefined}
            className={inputClass}
          />
          {fieldError('name')}
        </div>

        <div>
          <label htmlFor={id('email')} className="mb-1.5 block text-[0.92rem] font-semibold text-ink">
            Email
          </label>
          <input
            ref={fieldRefs.email}
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? id('email-error') : undefined}
            className={inputClass}
          />
          {fieldError('email')}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={id('message')} className="mb-1.5 block text-[0.92rem] font-semibold text-ink">
          Message
        </label>
        <textarea
          ref={fieldRefs.message}
          id={id('message')}
          name="message"
          rows={6}
          maxLength={MESSAGE_MAX}
          required
          value={values.message}
          onChange={handleChange}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? id('message-error') : undefined}
          className={`${inputClass} min-h-36 resize-y`}
        />
        {fieldError('message')}
      </div>

      {/* Web3Forms honeypot: hidden from people and assistive tech. */}
      <input
        ref={honeypotRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: 'none' }}
      />

      <button type="submit" className={buttonClass('primary', 'mt-6 min-w-40')} disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>

      {/* Always rendered so screen readers register the live region before it changes. */}
      <div aria-live="polite" role="status">
        {status.state === 'sent' && (
          <p className="mt-5 flex items-start gap-2.5 rounded-[10px] border-2 border-teal bg-teal/10 px-4 py-3 text-[0.95rem] text-ink">
            <CheckIcon className="mt-[0.2em] shrink-0 text-teal" />
            <span>
              Message sent. Thanks{status.name ? `, ${status.name}` : ''}, I&rsquo;ll reply to your email soon.
            </span>
          </p>
        )}
        {status.state === 'error' && (
          <p className="mt-5 flex items-start gap-2.5 rounded-[10px] border-2 border-clay-ink bg-clay-soft px-4 py-3 text-[0.95rem] text-ink">
            <AlertIcon className="mt-[0.2em] shrink-0 text-clay-ink" />
            <span>{status.message}</span>
          </p>
        )}
      </div>
    </form>
  )
}
