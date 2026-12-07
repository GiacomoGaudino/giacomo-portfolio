
import { useTranslation } from 'react-i18next'

import {
    MessagesSquare,
    PenTool,
    Code2,
    Rocket,
} from 'lucide-react'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'

const steps = [
    { id: 'discovery', Icon: MessagesSquare },
    { id: 'design', Icon: PenTool },
    { id: 'development', Icon: Code2 },
    { id: 'launch', Icon: Rocket },
]

export default function Process() {
    const { t } = useTranslation()

    return (
        <RevealSection id="process">

            <SectionHeading
                number="05"
                label={t('process.label')}
                title={t('process.heading1')}
                accent={t('process.heading2')}
                description={t('process.description')}
            />

            <div className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-4
      ">
                {steps.map(({ id, Icon }, index) => (
                    <article
                        key={id}
                        className="
              section-reveal group
              flex min-h-72 flex-col
              rounded-xl border border-border
              bg-surface p-6
              transition-colors duration-300
              hover:border-accent-text
              lg:p-8
            "
                    >

                        <div className="
              flex items-center justify-between
            ">
                            <span className="
                font-display text-5xl
                font-bold tracking-tighter
                text-accent-text
              ">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <Icon
                                size={28}
                                strokeWidth={1.5}
                                className="
                  text-accent-text
                  transition-transform duration-300
                  group-hover:-translate-y-1
                "
                                aria-hidden="true"
                            />
                        </div>

                        <div className="mt-auto pt-12">

                            <h3 className="
                font-display text-2xl
                font-bold tracking-tight
              ">
                                {t(`process.steps.${id}.title`)}
                            </h3>

                            <p className="
                mt-4 text-sm leading-relaxed
                text-muted
              ">
                                {t(`process.steps.${id}.description`)}
                            </p>

                        </div>
                    </article>
                ))}
            </div>

        </RevealSection>
    )
}
