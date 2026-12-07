import {
    lazy,
    Suspense,
    useEffect,
    useRef,
    useState,
} from 'react'

import { useTranslation } from 'react-i18next'
import { ArrowDown } from 'lucide-react'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

import Button from '../components/ui/Button'

import '../styles/mobile.css'

gsap.registerPlugin(useGSAP)

const DigitalMatter = lazy(
    () => import('../components/ui/DigitalMatter')
)

function MatterPlaceholder() {
    return (
        <div
            className="relative w-full"
            aria-hidden="true"
        >
            <div className="
                matter-placeholder-canvas
                relative aspect-square
                w-full overflow-hidden
            " />

            <div className="matter-placeholder-controls h-9" />

            <div className="mt-4 h-[15px]" />
        </div>
    )
}

function DeferredDigitalMatter() {
    const visualRef = useRef(null)

    const [ready, setReady] = useState(false)

    useEffect(() => {
        const element = visualRef.current

        if (!element) return

        let idleId = null
        let timeoutId = null
        let scheduled = false

        function loadMatter() {
            setReady(true)
        }

        function scheduleLoading() {
            if (scheduled) return

            scheduled = true

            if ('requestIdleCallback' in window) {
                idleId = window.requestIdleCallback(
                    loadMatter,
                    { timeout: 1000 }
                )
            } else {
                timeoutId = window.setTimeout(
                    loadMatter,
                    0
                )
            }
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    scheduleLoading()
                    observer.disconnect()
                }
            },
            {
                rootMargin: '100px',
            }
        )

        observer.observe(element)

        return () => {
            observer.disconnect()

            if (idleId !== null) {
                window.cancelIdleCallback(idleId)
            }

            if (timeoutId !== null) {
                window.clearTimeout(timeoutId)
            }
        }
    }, [])

    return (
        <div ref={visualRef} className="w-full">
            {ready ? (
                <Suspense fallback={<MatterPlaceholder />}>
                    <DigitalMatter />
                </Suspense>
            ) : (
                <MatterPlaceholder />
            )}
        </div>
    )
}

export default function Hero() {
    const { t } = useTranslation()
    const heroRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                gsap.from('.hero-decoration', {
                    y: 8,
                    duration: 0.45,
                    ease: 'power2.out',
                    stagger: 0.08,
                    clearProps: 'transform',
                })
            },
            heroRef.current
        )

        return () => media.revert()
    }, {
        scope: heroRef,
    })

    return (
        <section
            ref={heroRef}
            id="hero"
            className="
                relative mx-auto flex
                min-h-[calc(100svh-80px)]
                max-w-[1440px] flex-col
                justify-center overflow-hidden
                px-6 py-16
                md:px-12 lg:py-20
            "
        >
            <div className="
                hero-composition
                grid items-center gap-10
                lg:grid-cols-12 lg:gap-4
            ">

                {/* Hero content */}

                <div className="
                    hero-content
                    relative z-10 min-w-0
                    lg:col-span-7
                ">
                    <div className="
                        hero-availability
                        hero-decoration mb-8
                        flex items-center gap-3
                    ">
                        <span
                            aria-hidden="true"
                            className="
                                h-2 w-2 shrink-0
                                rounded-full bg-accent-text
                            "
                        />

                        <span className="
                            font-mono text-xs
                            uppercase tracking-widest
                            text-muted
                        ">
                            {t('hero.availability')}
                        </span>
                    </div>

                    <p className="
                        hero-greeting
                        mb-4 text-xl text-muted
                    ">
                        {t('hero.greeting')}
                    </p>

                    <h1 className="
                        hero-headline
                        font-display
                        text-[clamp(3rem,6.5vw,7.5rem)]
                        font-bold leading-[0.98]
                        tracking-tighter
                    ">
                        <span className="block">
                            {t('hero.headline1')}
                        </span>

                        <span className="
                            block text-accent-text
                        ">
                            {t('hero.headline2')}
                        </span>
                    </h1>

                    <p className="
                        hero-description
                        mt-8 max-w-lg text-lg
                        leading-relaxed text-muted
                    ">
                        {t('hero.description')}
                    </p>

                    <div className="
                        hero-actions
                        mt-10 flex flex-wrap gap-4
                    ">
                        <Button
                            href="/#contact-form"
                            icon
                            magnetic
                        >
                            {t('hero.primaryCta')}
                        </Button>

                        <Button
                            href="/#work"
                            variant="secondary"
                        >
                            {t('hero.secondaryCta')}

                            <ArrowDown
                                size={16}
                                aria-hidden="true"
                            />
                        </Button>
                    </div>
                </div>

                {/* Digital Matter */}

                <div className="
                    hero-matter
                    mx-auto w-full max-w-[520px]
                    min-w-0 lg:col-span-5
                ">
                    <DeferredDigitalMatter />
                </div>
            </div>

            {/* Hero signature */}

            <div className="
                hero-signature
                hero-decoration mt-12
                flex flex-wrap items-center
                justify-between gap-4
                border-t border-border pt-5
                font-mono text-[10px]
                uppercase tracking-widest
                text-muted lg:mt-20
            ">
                <span>01 / Digital Craftsmanship</span>

                <span>{t('hero.location')}</span>
            </div>
        </section>
    )
}