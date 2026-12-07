
import { useTranslation } from 'react-i18next'
import { ArrowDown } from 'lucide-react'

import Button from '../components/ui/Button'

export default function Hero() {
    const { t } = useTranslation()

    return (
        <section
            id="hero"
            className="
        relative mx-auto flex min-h-[calc(100svh-80px)]
        max-w-[1440px] flex-col justify-center
        overflow-hidden px-6 py-20 md:px-12
      "
        >
            <div className="relative z-10">

                <div className="mb-8 flex items-center gap-3">
                    <span
                        className="
              h-2 w-2 rounded-full bg-accent-text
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

                <p className="mb-4 text-xl text-muted">
                    {t('hero.greeting')}
                </p>

                <h1
                    className="
            font-display
            text-[clamp(3rem,8vw,7.5rem)]
            font-bold leading-[0.98] tracking-tighter
          "
                >
                    {t('hero.headline1')}

                    <br />

                    <span className="text-accent-text">
                        {t('hero.headline2')}
                    </span>
                </h1>

                <p
                    className="
            mt-8 max-w-lg text-lg
            leading-relaxed text-muted
          "
                >
                    {t('hero.description')}
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Button href="/#contact" icon>
                        {t('hero.primaryCta')}
                    </Button>

                    <Button href="/#work" variant="secondary">
                        {t('hero.secondaryCta')}
                        <ArrowDown size={16} aria-hidden="true" />
                    </Button>
                </div>

            </div>
        </section>
    )
}
