
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowDown } from 'lucide-react'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

import Button from '../components/ui/Button'
import DigitalMatter from '../components/ui/DigitalMatter'

gsap.registerPlugin(useGSAP)

export default function Hero() {
    const { t } = useTranslation()
    const heroRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                const timeline = gsap.timeline({
                    defaults: {
                        ease: 'power3.out',
                    },
                })

                timeline
                    .from('.hero-reveal', {
                        y: 30,
                        opacity: 0,
                        duration: 0.85,
                        stagger: 0.12,
                    })
                    .from('.hero-visual', {
                        opacity: 0,
                        scale: 0.95,
                        duration: 1.2,
                    }, '-=0.7')
            }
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
        px-6 py-16 md:px-12 lg:py-20
      "
        >

            <div
                className="
          grid items-center gap-10
          lg:grid-cols-12 lg:gap-4
        "
            >

                {/* Hero content */}

                <div className="relative z-10 lg:col-span-7">

                    <div
                        className="
              hero-reveal mb-8 flex
              items-center gap-3
            "
                    >
                        <span
                            className="
                h-2 w-2 rounded-full
                bg-accent-text
              "
                        />

                        <span
                            className="
                font-mono text-xs uppercase
                tracking-widest text-muted
              "
                        >
                            {t('hero.availability')}
                        </span>
                    </div>

                    <p
                        className="
              hero-reveal mb-4
              text-xl text-muted
            "
                    >
                        {t('hero.greeting')}
                    </p>

                    <h1
                        className="
              font-display
              text-[clamp(3rem,6.5vw,7.5rem)]
              font-bold leading-[0.98]
              tracking-tighter
            "
                    >
                        <span className="hero-reveal block">
                            {t('hero.headline1')}
                        </span>

                        <span
                            className="
                hero-reveal block
                text-accent-text
              "
                        >
                            {t('hero.headline2')}
                        </span>
                    </h1>

                    <p
                        className="
              hero-reveal mt-8 max-w-lg
              text-lg leading-relaxed
              text-muted
            "
                    >
                        {t('hero.description')}
                    </p>

                    <div
                        className="
              hero-reveal mt-10 flex
              flex-wrap gap-4
            "
                    >
                        <Button href="/#contact" icon magnetic>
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

                <div
                    className="
            hero-visual mx-auto w-full
            max-w-[520px]
            lg:col-span-5
          "
                >
                    <DigitalMatter />
                </div>

            </div>

            {/* Hero signature */}

            <div
                className="
          hero-reveal mt-12 flex
          flex-wrap items-center
          justify-between gap-4
          border-t border-border pt-5
          font-mono text-[10px]
          uppercase tracking-widest
          text-muted lg:mt-20
        "
            >
                <span>01 / Digital Craftsmanship</span>

                <span>{t('hero.location')}</span>
            </div>

        </section>
    )
}
