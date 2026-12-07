
import { useTranslation } from 'react-i18next'
import { FaGithub } from 'react-icons/fa'
import { ArrowUpRight } from 'lucide-react'

import RevealSection from '../components/ui/RevealSection'
import SectionHeading from '../components/ui/SectionHeading'
import { technologyGroups } from '../data/technologies'

function AboutVisual() {
    return (
        <div className="
  about-visual relative flex aspect-square
  items-center justify-center
  overflow-hidden rounded-xl
  border border-border bg-surface
">
            <svg
                viewBox="0 0 300 300"
                className="
  about-geometry w-4/5 text-accent-text
"
                fill="none"
                aria-hidden="true"
            >
                {Array.from({ length: 20 }, (_, index) => (
                    <rect
                        key={index}
                        x={45 + index * 2.2}
                        y={45 + index * 2.2}
                        width={210 - index * 4.4}
                        height={210 - index * 4.4}
                        rx="3"
                        stroke="currentColor"
                        strokeWidth="0.8"
                        opacity={0.3 + index * 0.035}
                        transform={`
              rotate(${index * 9} 150 150)
            `}
                    />
                ))}
            </svg>

            <span className="
        absolute bottom-5 left-5
        font-mono text-[10px] uppercase
        tracking-widest text-muted
      ">
                FIG. 01 / Structure & Logic
            </span>

            <span className="
        absolute right-5 top-5
        font-mono text-[10px] text-accent-text
      ">
                [ G / 001 ]
            </span>
        </div>
    )
}

export default function About() {
    const { t } = useTranslation()

    return (
        <RevealSection id="about">

            <SectionHeading
                number="03"
                label={t('about.label')}
                title={t('about.heading1')}
                accent={t('about.heading2')}
            />

            <div className="
        grid items-center gap-12
        lg:grid-cols-12 lg:gap-20
      ">

                <div className="
          section-reveal lg:col-span-7
        ">
                    <p className="
            font-display text-2xl
            font-medium leading-relaxed
            md:text-3xl
          ">
                        {t('about.intro')}
                    </p>

                    <p className="
            mt-6 text-lg leading-relaxed text-muted
          ">
                        {t('about.paragraph1')}
                    </p>

                    <p className="
            mt-5 text-lg leading-relaxed text-muted
          ">
                        {t('about.paragraph2')}
                    </p>

                    <p className="
            mt-8 font-mono text-xs
            uppercase tracking-widest
            text-accent-text
          ">
                        {t('about.signature')}
                    </p>

                    <a
                        href="https://github.com/GiacomoGaudino"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
              mt-8 inline-flex items-center gap-3
              text-sm font-medium
              hover:text-accent-text
            "
                    >
                        <FaGithub size={20} aria-hidden="true" />

                        {t('about.github')}

                        <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                        />
                    </a>
                </div>

                <div className="
          section-reveal mx-auto w-full
          max-w-md lg:col-span-5
        ">
                    <AboutVisual />
                </div>

            </div>

            <div className="
        mt-20 border-t border-border pt-12
      ">

                <h3 className="
          section-reveal font-display
          text-3xl font-bold tracking-tight
        ">
                    {t('about.stackTitle')}
                </h3>

                <p className="
          section-reveal mt-3 text-muted
        ">
                    {t('about.stackDescription')}
                </p>

                <div className="
          mt-10 grid gap-10 md:grid-cols-3
        ">
                    {technologyGroups.map(group => (
                        <div
                            key={group.id}
                            className="section-reveal"
                        >
                            <h4 className="
                font-mono text-xs uppercase
                tracking-widest text-accent-text
              ">
                                {t(`about.groups.${group.id}`)}
                            </h4>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {group.technologies.map(technology => (
                                    <span
                                        key={technology}
                                        className="
                      rounded-md border border-border
                      bg-surface px-3 py-2
                      font-mono text-xs
                      transition-colors
                      hover:border-accent-text
                    "
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </RevealSection>
    )
}
