
import { useTranslation } from 'react-i18next'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import FAQGeometry from '../components/ui/FAQGeometry'

import '../styles/faq-geometry.css'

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
                max-w-3xl
                text-base leading-relaxed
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

            <div className="faq-composition">

                {/* Introduction and decorative geometry */}

                <div className="
                    section-reveal
                    flex min-w-0 flex-col
                ">

                    <p className="
                        max-w-sm
                        leading-relaxed text-muted
                    ">
                        {t('faq.description')}
                    </p>

                    <Button
                        href="/#contact-form"
                        variant="secondary"
                        icon
                        className="mt-6 self-start"
                    >
                        {t('faq.cta')}
                    </Button>

                    {/* Developer-inspired composition */}

                    <div className="
                        mt-8 lg:mt-12
                        w-full
                    ">
                        <FAQGeometry />
                    </div>

                </div>

                {/* FAQ accordion */}

                <div className="
                    faq-content
                    section-reveal
                    min-w-0
                ">
                    <Accordion items={items} />
                </div>

            </div>

        </RevealSection>
    )
}
