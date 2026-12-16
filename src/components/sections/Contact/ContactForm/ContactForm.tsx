import {
  lazy,
  Suspense,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import type { FocusEvent, FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import emailjs from '@emailjs/browser'

import Button from '../../../../components/ui/Button/Button'

import './ContactForm.css'

/* =========================
   Lazy Components
========================= */

const ReCAPTCHA = lazy(() => import('react-google-recaptcha'))

/* =========================
   Types
========================= */

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

type FieldName = 'name' | 'email' | 'subject' | 'message'

type FormField = HTMLInputElement | HTMLTextAreaElement

type FieldErrors = Partial<Record<FieldName, string>>

type CaptchaTheme = 'light' | 'dark'

/* =========================
   Constants
========================= */

const FIELD_NAMES: FieldName[] = [
  'name',
  'email',
  'subject',
  'message',
]

const HAS_LETTERS_REGEX = /[\p{L}\p{M}]/u

const NAME_REGEX = /^[\p{L}\p{M}\s.'’-]+$/u

/* =========================
   Client-side Detection
========================= */

const subscribeToClient = (): (() => void) => {
  return () => {}
}

const getClientSnapshot = (): boolean => true

const getServerSnapshot = (): boolean => false

/* =========================
   Theme Detection
========================= */

const subscribeToTheme = (
  callback: () => void,
): (() => void) => {
  if (typeof document === 'undefined') {
    return () => {}
  }

  const observer = new MutationObserver(callback)

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  return () => observer.disconnect()
}

const getThemeSnapshot = (): CaptchaTheme => {
  if (typeof document === 'undefined') return 'dark'

  return document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark'
}

const getServerThemeSnapshot = (): CaptchaTheme => 'dark'

/* =========================
   Contact Form
========================= */

function ContactForm(): React.JSX.Element {
  const { t } = useTranslation()

  const formRef = useRef<HTMLFormElement>(null)

  const recaptchaRef = useRef<
    import('react-google-recaptcha').default | null
  >(null)

  const captchaTokenConfigRef = useRef<string | null>(null)

  const isSendingRef = useRef(false)

  const [status, setStatus] = useState<FormStatus>('idle')

  const [touched, setTouched] = useState<
    Partial<Record<FieldName, boolean>>
  >({})

  const [errors, setErrors] = useState<FieldErrors>({})

  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [captchaError, setCaptchaError] = useState(false)
  const [captchaVisible, setCaptchaVisible] = useState(false)

  // Render reCAPTCHA only after hydration.
  const isMounted = useSyncExternalStore(
    subscribeToClient,
    getClientSnapshot,
    getServerSnapshot,
  )

  // Follow the active website theme.
  const captchaTheme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  )

  // Recreate the widget only when the theme changes.
  const captchaConfigKey = captchaTheme

  const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY

  /* =========================
     Validation
  ========================= */

  const getValidationMessage = (field: FormField): string => {
    const value = field.value.trim()

    if (!value) {
      return `contact.form.validation.${field.name}.required`
    }

    switch (field.name) {
      case 'name': {
        if (value.length < 3) {
          return 'contact.form.validation.name.tooShort'
        }

        if (
          !NAME_REGEX.test(value) ||
          !HAS_LETTERS_REGEX.test(value)
        ) {
          return 'contact.form.validation.name.invalid'
        }

        return ''
      }

      case 'email': {
        if (
          field instanceof HTMLInputElement &&
          field.validity.typeMismatch
        ) {
          return 'contact.form.validation.email.invalid'
        }

        return ''
      }

      case 'subject': {
        if (value.length < 3) {
          return 'contact.form.validation.subject.tooShort'
        }

        if (!HAS_LETTERS_REGEX.test(value)) {
          return 'contact.form.validation.subject.invalid'
        }

        return ''
      }

      case 'message': {
        if (value.length < 10) {
          return 'contact.form.validation.message.tooShort'
        }

        if (!HAS_LETTERS_REGEX.test(value)) {
          return 'contact.form.validation.message.invalid'
        }

        return ''
      }

      default:
        return ''
    }
  }

  /* =========================
     Field Events
  ========================= */

  const handleBlur = (
    event: FocusEvent<HTMLFormElement>,
  ): void => {
    const field = event.target

    if (
      !(field instanceof HTMLInputElement) &&
      !(field instanceof HTMLTextAreaElement)
    ) {
      return
    }

    if (!FIELD_NAMES.includes(field.name as FieldName)) return

    const name = field.name as FieldName

    if (name === 'email') {
      field.value = field.value.trim()
    }

    const error = getValidationMessage(field)

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: error,
    }))
  }

  const handleInput = (
    event: FormEvent<HTMLFormElement>,
  ): void => {
    const field = event.target

    if (
      !(field instanceof HTMLInputElement) &&
      !(field instanceof HTMLTextAreaElement)
    ) {
      return
    }

    if (!FIELD_NAMES.includes(field.name as FieldName)) return

    const name = field.name as FieldName

    // Invalidate CAPTCHA when the user edits a field.
    if (captchaVisible) {
      resetCaptcha()
      setCaptchaVisible(false)
    }

    if (touched[name]) {
      const error = getValidationMessage(field)

      setErrors((previous) => ({
        ...previous,
        [name]: error,
      }))
    }
  }

  /* =========================
     reCAPTCHA Events
  ========================= */

  const handleCaptchaChange = (token: string | null): void => {
    if (!token) {
      captchaTokenConfigRef.current = null
      setCaptchaToken(null)
      return
    }

    captchaTokenConfigRef.current = captchaConfigKey

    setCaptchaToken(token)
    setCaptchaError(false)

    // Send automatically after successful CAPTCHA verification.
    void sendEmail(token)
  }

  const handleCaptchaExpired = (): void => {
    captchaTokenConfigRef.current = null

    setCaptchaToken(null)
    setCaptchaError(true)
  }

  const handleCaptchaError = (): void => {
    captchaTokenConfigRef.current = null

    setCaptchaToken(null)
    setCaptchaError(true)
  }

  const resetCaptcha = (): void => {
    recaptchaRef.current?.reset()

    captchaTokenConfigRef.current = null

    setCaptchaToken(null)
    setCaptchaError(false)
  }

  /* =========================
     Email Sending
  ========================= */

  const sendEmail = async (token: string): Promise<void> => {
    const form = formRef.current

    if (!form || isSendingRef.current) return

    if (
      !token ||
      captchaTokenConfigRef.current !== captchaConfigKey
    ) {
      setCaptchaError(true)
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      console.error('Contact form configuration is incomplete.')
      setStatus('error')
      return
    }

    isSendingRef.current = true
    setStatus('sending')

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        form,
        { publicKey },
      )

      setStatus('success')

      form.reset()

      setTouched({})
      setErrors({})

      setCaptchaVisible(false)
      resetCaptcha()
    } catch (error) {
      console.error('Contact form submission failed:', error)

      setStatus('error')

      resetCaptcha()
    } finally {
      isSendingRef.current = false
    }
  }

  /* =========================
     Form Submission
  ========================= */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ): void => {
    event.preventDefault()

    const form = formRef.current

    if (!form || isSendingRef.current) return

    /* Honeypot Protection */

    const honeypot = form.elements.namedItem(
      'company_website',
    ) as HTMLInputElement | null

    if (honeypot?.value) {
      setStatus('success')
      form.reset()

      setTouched({})
      setErrors({})

      setCaptchaVisible(false)
      resetCaptcha()
      return
    }

    /* Validate All Fields */

    const nextErrors: FieldErrors = {}

    FIELD_NAMES.forEach((name) => {
      const field = form.elements.namedItem(name)

      if (
        !(field instanceof HTMLInputElement) &&
        !(field instanceof HTMLTextAreaElement)
      ) {
        return
      }

      field.value = field.value.trim()

      nextErrors[name] = getValidationMessage(field)
    })

    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    })

    setErrors(nextErrors)

    /* Focus First Invalid Field */

    const firstInvalidField = FIELD_NAMES.find(
      (name) => nextErrors[name],
    )

    if (firstInvalidField) {
      const field = form.elements.namedItem(firstInvalidField)

      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement
      ) {
        field.focus()
      }

      return
    }

    /* EmailJS Configuration */

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      !recaptchaSiteKey
    ) {
      console.error('Contact form configuration is incomplete.')
      setStatus('error')
      return
    }

    /* Show CAPTCHA after successful validation */

    if (!captchaVisible) {
      setCaptchaVisible(true)
      setCaptchaError(false)
      return
    }

    /* Send if a valid CAPTCHA token already exists */

    if (
      captchaToken &&
      captchaTokenConfigRef.current === captchaConfigKey
    ) {
      void sendEmail(captchaToken)
      return
    }

    setCaptchaError(true)
  }

  /* =========================
     Form Events
  ========================= */

  const handleChange = (): void => {
    if (status === 'success' || status === 'error') {
      setStatus('idle')
    }
  }

  /* =========================
     Field Error
  ========================= */

  const getFieldError = (name: FieldName): string => {
    const errorKey = touched[name] ? errors[name] : ''

    return errorKey ? t(errorKey) : ''
  }

  /* =========================
     Render
  ========================= */

  return (
    <section
      className="contact-form-section contact-reveal"
      aria-labelledby="contact-form-title"
    >
      <div className="contact-form-intro">
        <span className="contact-section-kicker">
          02 / {t('contact.form.sectionLabel')}
        </span>

        <h2 id="contact-form-title">
          {t('contact.form.title')}
        </h2>

        <p>{t('contact.form.description')}</p>

        <p className="contact-form-required-note">
          {t('contact.form.requiredNote')}
        </p>
      </div>

      <form
        ref={formRef}
        className="contact-form"
        onSubmit={handleSubmit}
        onChange={handleChange}
        onBlur={handleBlur}
        onInput={handleInput}
        noValidate
      >
        {/* Honeypot */}

        <div
          className="contact-form-honeypot"
          aria-hidden="true"
        >
          <label htmlFor="contact-company-website">
            Website
          </label>

          <input
            id="contact-company-website"
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-form-fields">
          {/* Name */}

          <div className="contact-form-field">
            <label htmlFor="contact-name">
              {t('contact.form.name')}
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder={t('contact.form.namePlaceholder')}
              autoComplete="name"
              maxLength={50}
              required
              aria-invalid={Boolean(getFieldError('name'))}
              aria-describedby={
                getFieldError('name')
                  ? 'contact-name-error'
                  : undefined
              }
            />

            {getFieldError('name') && (
              <span
                id="contact-name-error"
                className="contact-form-field-error"
              >
                {getFieldError('name')}
              </span>
            )}
          </div>

          {/* Email */}

          <div className="contact-form-field">
            <label htmlFor="contact-email">
              {t('contact.form.email')}
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder={t('contact.form.emailPlaceholder')}
              autoComplete="email"
              maxLength={254}
              required
              aria-invalid={Boolean(getFieldError('email'))}
              aria-describedby={
                getFieldError('email')
                  ? 'contact-email-error'
                  : undefined
              }
            />

            {getFieldError('email') && (
              <span
                id="contact-email-error"
                className="contact-form-field-error"
              >
                {getFieldError('email')}
              </span>
            )}
          </div>

          {/* Subject */}

          <div className="contact-form-field contact-form-field-full">
            <label htmlFor="contact-subject">
              {t('contact.form.subject')}
            </label>

            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder={t('contact.form.subjectPlaceholder')}
              maxLength={150}
              required
              aria-invalid={Boolean(getFieldError('subject'))}
              aria-describedby={
                getFieldError('subject')
                  ? 'contact-subject-error'
                  : undefined
              }
            />

            {getFieldError('subject') && (
              <span
                id="contact-subject-error"
                className="contact-form-field-error"
              >
                {getFieldError('subject')}
              </span>
            )}
          </div>

          {/* Message */}

          <div className="contact-form-field contact-form-field-full">
            <label htmlFor="contact-message">
              {t('contact.form.message')}
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder={t('contact.form.messagePlaceholder')}
              rows={6}
              maxLength={3000}
              required
              aria-invalid={Boolean(getFieldError('message'))}
              aria-describedby={
                getFieldError('message')
                  ? 'contact-message-error'
                  : undefined
              }
            />

            {getFieldError('message') && (
              <span
                id="contact-message-error"
                className="contact-form-field-error"
              >
                {getFieldError('message')}
              </span>
            )}
          </div>
        </div>

        {/* reCAPTCHA Reserved Space */}

        <div
          className={`contact-form-captcha ${
            captchaVisible ? 'is-visible' : ''
          }`}
          aria-hidden={!captchaVisible}
        >
          {captchaVisible && isMounted && recaptchaSiteKey && (
            <Suspense fallback={null}>
              <ReCAPTCHA
                key={captchaConfigKey}
                ref={recaptchaRef}
                sitekey={recaptchaSiteKey}
                theme={captchaTheme}
                size="normal"
                onChange={handleCaptchaChange}
                onExpired={handleCaptchaExpired}
                onErrored={handleCaptchaError}
              />
            </Suspense>
          )}

          {captchaVisible && captchaError && (
            <span
              className="contact-form-field-error"
              role="alert"
            >
              {t(
                'contact.form.captchaRequired',
                'Please complete the reCAPTCHA verification.',
              )}
            </span>
          )}
        </div>

        {/* Footer */}

        <div className="contact-form-footer">
          <Button
            type="submit"
            className="contact-form-submit"
            icon={
              <i
                className="bi bi-arrow-up-right directional-arrow directional-arrow-diagonal is-interactive"
                aria-hidden="true"
              />
            }
            iconPosition="end"
            disabled={status === 'sending'}
          >
            {status === 'sending'
              ? t('contact.form.sending')
              : t('contact.form.submit')}
          </Button>

          <div
            className={`contact-form-status is-${status}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {status === 'success' && (
              <span>{t('contact.form.success')}</span>
            )}

            {status === 'error' && (
              <span>{t('contact.form.error')}</span>
            )}
          </div>
        </div>
      </form>
    </section>
  )
}

export default ContactForm