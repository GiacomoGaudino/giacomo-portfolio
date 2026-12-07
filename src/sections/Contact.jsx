import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'

import {
    ArrowUpRight,
    CheckCircle,
    Mail,
    LoaderCircle,
} from 'lucide-react'

import { FaWhatsapp } from 'react-icons/fa'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'

import { services } from '../data/services'
import { site, getWhatsAppUrl } from '../config/site'

const serviceIds = [
    ...services.map(service => service.id),
    'other',
]

const budgetIds = [
    'unsure',
    'under500',
    '500to1000',
    '1000to2500',
    'over2500',
]

const initialForm = {
    name: '',
    email: '',
    service: '',
    budget: 'unsure',
    message: '',
    privacy: false,
    gotcha: '',
}

const inputClasses = `
    w-full rounded-md border border-border
    bg-background px-4 py-3.5
    text-sm text-foreground
    placeholder:text-muted
    transition-colors
    focus:border-accent-text
    focus:outline-none
`

export default function Contact() {
    const { t, i18n } = useTranslation()
    const location = useLocation()

    const [form, setForm] = useState(initialForm)
    const [status, setStatus] = useState('idle')

    const submittingRef = useRef(false)

    const whatsappUrl = getWhatsAppUrl(
        t('contact.whatsappMessage')
    )

    // Hide floating controls while the inquiry form is in view on phones.
    useEffect(() => {
        const formElement = document.getElementById('contact-form')
        if (!formElement) return

        const media = window.matchMedia('(max-width: 639px)')
        let inView = false
        function sync() {
            document.body.toggleAttribute('data-contact-form-visible', media.matches && inView)
        }
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            sync()
        }, { rootMargin: '-15% 0px -15% 0px', threshold: 0 })
        observer.observe(formElement)
        media.addEventListener('change', sync)
        return () => {
            observer.disconnect()
            media.removeEventListener('change', sync)
            document.body.removeAttribute('data-contact-form-visible')
        }
    }, [])

    // Automatically select the requested service

    useEffect(() => {
        const selectedService =
            location.state?.selectedService

        if (serviceIds.includes(selectedService)) {
            setForm(previous => ({
                ...previous,
                service: selectedService,
            }))
        }
    }, [location.key, location.state])

    // Update form fields

    function updateField(name, value) {
        setForm(previous => ({
            ...previous,
            [name]: value,
        }))

        if (status === 'error') {
            setStatus('idle')
        }
    }

    // Form submission

    async function handleSubmit(event) {
        event.preventDefault()

        if (submittingRef.current) return

        if (!site.formEndpoint) {
            setStatus('unconfigured')
            return
        }

        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.message.trim() ||
            !form.privacy
        ) {
            setStatus('invalid')
            return
        }

        submittingRef.current = true
        setStatus('sending')

        const payload = {
            name: form.name.trim(),
            email: form.email.trim(),

            service: form.service
                ? form.service
                : 'not-specified',

            budget: form.budget,
            message: form.message.trim(),
            privacyAcknowledged: true,
            language: i18n.resolvedLanguage,
            _gotcha: form.gotcha,
        }

        try {
            const response = await fetch(
                site.formEndpoint,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },

                    body: JSON.stringify(payload),
                }
            )

            if (!response.ok) {
                throw new Error(
                    'Form submission failed'
                )
            }

            setStatus('success')
            setForm({ ...initialForm })

        } catch {
            setStatus('error')

        } finally {
            submittingRef.current = false
        }
    }

    const isSending = status === 'sending'

    return (
        <RevealSection id="contact">

            <SectionHeading
                number="07"
                label={t('contact.label')}
                title={t('contact.heading1')}
                accent={t('contact.heading2')}
                description={t('contact.description')}
            />

            <div className="
                grid items-start gap-8 sm:gap-12
                lg:grid-cols-12 lg:gap-16
            ">

                {/* Direct contact channels */}

                <div className="
                    section-reveal lg:col-span-4
                ">

                    <h3 className="
                        font-display text-3xl
                        font-bold tracking-tight
                    ">
                        {t('contact.directTitle')}
                    </h3>

                    <p className="
                        mt-4 leading-relaxed
                        text-muted
                    ">
                        {t('contact.directDescription')}
                    </p>

                    <div className="mt-8 space-y-4">

                        {/* Email */}

                        {site.email && (
                            <a
                                href={`mailto:${site.email}`}
                                className="
                                    group flex items-center
                                    gap-4 rounded-lg
                                    border border-border
                                    bg-surface p-5
                                    transition-colors
                                    hover:border-accent-text
                                "
                            >
                                <Mail
                                    size={24}
                                    className="
                                        shrink-0
                                        text-accent-text
                                    "
                                    aria-hidden="true"
                                />

                                <div className="
                                    min-w-0 flex-1
                                ">
                                    <p className="
                                        text-sm font-semibold
                                    ">
                                        Email
                                    </p>

                                    <p className="
                                        mt-1 break-all
                                        text-xs text-muted
                                    ">
                                        {site.email}
                                    </p>
                                </div>

                                <ArrowUpRight
                                    size={18}
                                    className="shrink-0"
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                        {/* WhatsApp */}

                        {whatsappUrl && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    group flex items-center
                                    gap-4 rounded-lg
                                    border border-border
                                    bg-surface p-5
                                    transition-colors
                                    hover:border-[#25D366]
                                "
                            >
                                <FaWhatsapp
                                    size={26}
                                    className="
                                        shrink-0
                                        text-[#25D366]
                                    "
                                    aria-hidden="true"
                                />

                                <div className="flex-1">

                                    <p className="
                                        text-sm font-semibold
                                    ">
                                        WhatsApp
                                    </p>

                                    <p className="
                                        mt-1 text-xs
                                        text-muted
                                    ">
                                        {t('contact.whatsappLabel')}
                                    </p>

                                </div>

                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                    </div>

                    {/* Availability indicator */}

                    <div className="
                        mt-10 flex items-center gap-3
                        border-t border-border pt-6
                    ">
                        <span className="
                            h-2 w-2 rounded-full
                            bg-accent-text
                        " />

                        <span className="
                            font-mono text-xs
                            uppercase tracking-widest
                            text-muted
                        ">
                            {t('hero.availability')}
                        </span>
                    </div>

                </div>

                {/* Project inquiry form */}

                <div
                    id="contact-form"
                    className="
                        min-w-0 scroll-mt-[104px]
                        rounded-xl border border-border
                        bg-surface p-5 sm:p-8
                        lg:col-span-8 lg:p-10
                    "
                >

                    {status === 'success' ? (

                        /* Success confirmation */

                        <div className="
                            flex min-h-96 flex-col
                            items-center justify-center
                            gap-5 py-12 text-center
                        ">
                            <CheckCircle
                                size={56}
                                strokeWidth={1.5}
                                className="text-accent-text"
                                aria-hidden="true"
                            />

                            <h3
                                role="status"
                                className="
                                    font-display text-4xl
                                    font-bold tracking-tight
                                "
                            >
                                {t('contact.successTitle')}
                            </h3>

                            <p className="
                                max-w-sm leading-relaxed
                                text-muted
                            ">
                                {t('contact.successMessage')}
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    setStatus('idle')
                                }
                                className="
                                    mt-4 rounded-md
                                    border border-border
                                    px-5 py-3 text-sm
                                    hover:border-accent-text
                                "
                            >
                                {t('contact.sendAnother')}
                            </button>

                        </div>

                    ) : (

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 sm:space-y-8"
                            aria-busy={isSending}
                        >

                            <fieldset
                                disabled={isSending}
                                className="min-w-0 space-y-6 sm:space-y-8"
                            >

                                {/* Personal details */}

                                <div className="
                                    grid gap-5
                                    sm:grid-cols-2
                                ">

                                    <div>

                                        <label
                                            htmlFor="contact-name"
                                            className="
                                                mb-2 block
                                                text-sm font-medium
                                            "
                                        >
                                            {t('contact.name')} *
                                        </label>

                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            value={form.name}
                                            onChange={event =>
                                                updateField(
                                                    'name',
                                                    event.target.value
                                                )
                                            }
                                            maxLength={100}
                                            required
                                            className={inputClasses}
                                        />

                                    </div>

                                    <div>

                                        <label
                                            htmlFor="contact-email"
                                            className="
                                                mb-2 block
                                                text-sm font-medium
                                            "
                                        >
                                            {t('contact.email')} *
                                        </label>

                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={event =>
                                                updateField(
                                                    'email',
                                                    event.target.value
                                                )
                                            }
                                            maxLength={254}
                                            required
                                            className={inputClasses}
                                        />

                                    </div>

                                </div>

                                {/* Service selection */}

                                <fieldset className="min-w-0">

                                    <legend className="
                                        mb-4 text-sm
                                        font-medium
                                    ">
                                        {t('contact.service')}
                                    </legend>

                                    <div className="
                                        grid grid-cols-2 gap-2
                                    ">
                                        {serviceIds.map(id => (
                                            <label
                                                key={id}
                                                className={`min-w-0 cursor-pointer ${id === 'other' ? 'col-span-2 sm:col-span-1' : ''}`}
                                            >

                                                <input
                                                    type="radio"
                                                    name="service"
                                                    value={id}
                                                    checked={
                                                        form.service === id
                                                    }
                                                    onChange={() =>
                                                        updateField(
                                                            'service',
                                                            id
                                                        )
                                                    }
                                                    className="peer sr-only"
                                                />

                                                <span className="
                                                    flex h-full
                                                    items-center
                                                    justify-between
                                                    gap-2 rounded-md
                                                    border border-border
                                                    min-h-11 px-2.5 py-3 sm:px-4
                                                    break-words text-sm text-muted
                                                    transition-colors
                                                    hover:border-accent-text
                                                    peer-checked:border-accent-text
                                                    peer-checked:bg-accent/10
                                                    peer-checked:text-accent-text
                                                    peer-focus-visible:outline-2
                                                    peer-focus-visible:outline-accent-text
                                                ">
                                                    {id === 'other'
                                                        ? t('contact.other')
                                                        : t(`services.items.${id}.title`)
                                                    }
                                                </span>

                                            </label>
                                        ))}
                                    </div>

                                </fieldset>

                                {/* Budget */}

                                <div>

                                    <label
                                        htmlFor="contact-budget"
                                        className="
                                            mb-2 block text-sm
                                            font-medium
                                        "
                                    >
                                        {t('contact.budget')}
                                    </label>

                                    <select
                                        id="contact-budget"
                                        name="budget"
                                        value={form.budget}
                                        onChange={event =>
                                            updateField(
                                                'budget',
                                                event.target.value
                                            )
                                        }
                                        className={inputClasses}
                                    >
                                        {budgetIds.map(id => (
                                            <option
                                                key={id}
                                                value={id}
                                            >
                                                {t(`contact.budgets.${id}`)}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                                {/* Project description */}

                                <div>

                                    <label
                                        htmlFor="contact-message"
                                        className="
                                            mb-2 block text-sm
                                            font-medium
                                        "
                                    >
                                        {t('contact.message')} *
                                    </label>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={6}
                                        value={form.message}
                                        onChange={event =>
                                            updateField(
                                                'message',
                                                event.target.value
                                            )
                                        }
                                        placeholder={
                                            t('contact.placeholder')
                                        }
                                        minLength={10}
                                        maxLength={3000}
                                        required
                                        className={`
                                            ${inputClasses}
                                            resize-y
                                        `}
                                    />

                                    <p className="
                                        mt-2 text-right
                                        font-mono text-[10px]
                                        text-muted
                                    ">
                                        {form.message.length}/3000
                                    </p>

                                </div>

                                {/* Honeypot */}

                                <div hidden aria-hidden="true">

                                    <input
                                        type="text"
                                        name="_gotcha"
                                        value={form.gotcha}
                                        onChange={event =>
                                            updateField(
                                                'gotcha',
                                                event.target.value
                                            )
                                        }
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />

                                </div>

                                {/* Privacy acknowledgement */}

                                <div className="
                                    flex items-start gap-3
                                ">

                                    <input
                                        id="contact-privacy"
                                        type="checkbox"
                                        name="privacy"
                                        required
                                        checked={form.privacy}
                                        onChange={event =>
                                            updateField(
                                                'privacy',
                                                event.target.checked
                                            )
                                        }
                                        className="
                                            mt-1 h-5 w-5 sm:h-4 sm:w-4
                                            shrink-0
                                            accent-[#C6F85D]
                                        "
                                    />

                                    <label
                                        htmlFor="contact-privacy"
                                        className="
                                            text-xs leading-relaxed
                                            text-muted
                                        "
                                    >
                                        {t('contact.privacy')}{' '}

                                        <a
                                            href={`/${i18n.resolvedLanguage === 'en' ? 'en' : 'it'}/privacy`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                text-accent-text
                                                underline
                                            "
                                        >
                                            {t('contact.privacyLink')}
                                        </a>.

                                    </label>

                                </div>

                            </fieldset>

                            {/* Feedback messages */}

                            {[
                                'error',
                                'invalid',
                                'unconfigured',
                            ].includes(status) && (

                                    <p
                                        role="alert"
                                        className="
                                        rounded-md border
                                        border-red-500/30
                                        bg-red-500/10
                                        p-4 text-sm
                                        text-foreground
                                    "
                                    >
                                        {t(`contact.status.${status}`)}
                                    </p>

                                )}

                            {/* Submit button */}

                            <button
                                type="submit"
                                disabled={isSending}
                                className="
                                    flex w-full
                                    items-center justify-center
                                    gap-3 rounded-md
                                    bg-accent px-6 py-4
                                    font-semibold
                                    text-accent-foreground
                                    transition-all
                                    hover:brightness-95
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                "
                            >
                                {isSending ? (

                                    <>

                                        <LoaderCircle
                                            size={20}
                                            className="animate-spin"
                                            aria-hidden="true"
                                        />

                                        {t('contact.sending')}

                                    </>

                                ) : (

                                    <>

                                        {t('contact.submit')}

                                        <ArrowUpRight
                                            size={20}
                                            aria-hidden="true"
                                        />

                                    </>

                                )}
                            </button>

                            <p className="
                                text-xs text-muted
                            ">
                                {t('contact.requiredFields')}
                            </p>

                        </form>

                    )}

                </div>

            </div>

        </RevealSection>
    )
}
