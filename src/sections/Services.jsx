
import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'

import { services } from '../data/services'

export default function Services() {
    const { t, i18n } = useTranslation()

    const locale =
        i18n.resolvedLanguage === 'it'
            ? 'it-IT'
            : 'en-GB'

    const currency = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    })

    const items = services.map(service => {
        const key = `services.items.${service.id}`

        const features = t(`${key}.features`, {
            returnObjects: true,
        })

        const price = `
      ${t('services.from')}
      ${currency.format(service.price)}
      ${service.recurring ? t('services.month') : ''}
    `

        return {
            id: service.id,
            title: t(`${key}.title`),
            price,

            content: (
                <div className="
          grid gap-8 md:grid-cols-2
        ">

                    <div>
                        <p className="
              max-w-xl text-base
              leading-relaxed md:text-lg
            ">
                            {t(`${key}.description`)}
                        </p>

                        <Button
                            href="/#contact-form"
                            state={{
                                selectedService: service.id,
                            }}
                            variant="secondary"
                            icon
                            className="mt-6"
                        >
                            {t('services.cta')}
                        </Button>
                    </div>

                    <ul className="space-y-3">
                        {Array.isArray(features) &&
                            features.map(feature => (
                                <li
                                    key={feature}
                                    className="
                    flex items-start gap-3 text-sm
                  "
                                >
                                    <Check
                                        size={17}
                                        className="
                      mt-0.5 shrink-0
                      text-accent-text
                    "
                                        aria-hidden="true"
                                    />

                                    <span>{feature}</span>
                                </li>
                            ))}
                    </ul>

                </div>
            ),
        }
    })

    return (
        <RevealSection id="services">

            <SectionHeading
                number="04"
                label={t('services.label')}
                title={t('services.heading1')}
                accent={t('services.heading2')}
                description={t('services.description')}
            />

            <div className="section-reveal">
                <Accordion
                    items={items}
                    variant="services"
                />
            </div>

            <p className="
        section-reveal mt-8 max-w-2xl
        text-sm leading-relaxed text-muted
      ">
                {t('services.disclaimer')}
            </p>

        </RevealSection>
    )
}
