
import { useTranslation } from 'react-i18next'

import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import About from '../sections/About'
import Services from '../sections/Services'
import Process from '../sections/Process'
import FAQ from '../sections/FAQ'

export default function Home() {
    const { t } = useTranslation()

    return (
        <>
            <Hero />

            <Projects />

            <About />

            <Services />

            <Process />

            <FAQ />

            {/* Contact placeholder — Sprint 07 */}

            <section
                id="contact"
                className="
          mx-auto min-h-[60vh] max-w-[1440px]
          border-t border-border
          px-6 py-24 md:px-12
        "
            >
                <span className="
          font-mono text-xs uppercase
          tracking-widest text-accent-text
        ">
                    07 / {t('nav.contact')}
                </span>

                <h2 className="
          mt-4 font-display text-4xl
          font-bold tracking-tight md:text-6xl
        ">
                    {t('sections.contact')}
                </h2>

                <p className="mt-6 text-muted">
                    {t('common.comingSoon')}
                </p>
            </section>
        </>
    )
}
