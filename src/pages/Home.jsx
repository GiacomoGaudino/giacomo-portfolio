
import { useTranslation } from 'react-i18next'

import Hero from '../sections/Hero'
import Projects from '../sections/Projects'

const sections = [
    { id: 'about', title: 'sections.about' },
    { id: 'services', title: 'sections.services' },
    { id: 'contact', title: 'sections.contact' },
]

export default function Home() {
    const { t } = useTranslation()

    return (
        <>
            <Hero />

            <Projects />

            {sections.map(({ id, title }) => (
                <section
                    key={id}
                    id={id}
                    className="
            mx-auto min-h-[60vh] max-w-[1440px]
            border-t border-border
            px-6 py-24 md:px-12
          "
                >
                    <span
                        className="
              font-mono text-xs uppercase
              tracking-widest text-accent-text
            "
                    >
                        {id}
                    </span>

                    <h2
                        className="
              mt-4 font-display text-4xl
              font-bold tracking-tight md:text-6xl
            "
                    >
                        {t(title)}
                    </h2>

                    <p className="mt-6 text-muted">
                        {t('common.comingSoon')}
                    </p>
                </section>
            ))}
        </>
    )
}
