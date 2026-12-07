import { useTranslation } from 'react-i18next'
import { useRef } from 'react'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import {
    MessagesSquare,
    PenTool,
    Code2,
    Rocket,
} from 'lucide-react'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const steps = [
    { id: 'discovery', Icon: MessagesSquare },
    { id: 'design', Icon: PenTool },
    { id: 'development', Icon: Code2 },
    { id: 'launch', Icon: Rocket },
]

export default function Process() {
    const { t } = useTranslation()
    const gridRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(min-width: 1280px) and (prefers-reduced-motion: no-preference)',
            () => {
                gsap.from('.process-card', {
                    opacity: 0,
                    y: 40,
                    duration: 0.75,
                    stagger: 0.12,
                    ease: 'power3.out',

                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                })
            },
            gridRef.current
        )

        return () => media.revert()
    }, {
        scope: gridRef,
    })

    return (
        <RevealSection id="process">

            <SectionHeading
                number="05"
                label={t('process.label')}
                title={t('process.heading1')}
                accent={t('process.heading2')}
                description={t('process.description')}
            />

            <div
                ref={gridRef}
                className="
                    process-timeline
                    grid grid-cols-1 gap-4
                    sm:grid-cols-2 xl:grid-cols-4
                "
            >
                {steps.map(({ id, Icon }, index) => (
                    <article
                        key={id}
                        className="
                            process-card group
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
                                process-step-number
                                font-display text-5xl
                                font-bold tracking-tighter
                                text-accent-text
                            ">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <span className="
                                process-step-icon
                                inline-flex
                            ">
                                <Icon
                                    size={28}
                                    strokeWidth={1.5}
                                    className="
                                        text-accent-text
                                        transition-transform
                                        duration-300
                                        group-hover:-translate-y-1
                                    "
                                    aria-hidden="true"
                                />
                            </span>
                        </div>

                        <div className="
                            process-step-content
                            mt-auto pt-12
                        ">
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