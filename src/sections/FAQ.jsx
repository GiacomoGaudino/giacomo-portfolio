
import { useTranslation } from 'react-i18next'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'

const questionIds = [
    'price',
    'timeline',
    'hosting',
    'content',
    'maintenance',
    'ownership',
    'seo',
    'remote',
]

export default function FAQ() {
    const { t } = useTranslation()

    const items = questionIds.map(id => ({
        id,
        title: t(`faq.items.${id}.question`),

        content: (
            <p className="
        max-w-3xl text-base leading-relaxed
      ">
                {t(`faq.items.${id}.answer`)}
            </p>
        ),
    }))

    return (
        <RevealSection id="faq">

            <SectionHeading
                number="06"
                label={t('faq.label')}
                title={t('faq.heading1')}
                accent={t('faq.heading2')}
            />

            <div className="
        grid gap-12 lg:grid-cols-12
      ">

                <div className="
          section-reveal lg:col-span-4
        ">
                    <p className="
            max-w-sm leading-relaxed text-muted
          ">
                        {t('faq.description')}
                    </p>

                    <Button
                        href="/#contact-form"
                        variant="secondary"
                        icon
                        className="mt-6"
                    >
                        {t('faq.cta')}
                    </Button>
                </div>

                <div className="
          section-reveal min-w-0 lg:col-span-8
        ">
                    <Accordion items={items} />
                </div>

            </div>

        </RevealSection>
    )
}
