
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import ProjectCard from '../components/ui/ProjectCard'
import { getFeaturedProjects } from '../data/projects'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const featuredProjects = getFeaturedProjects()

const layout = [
    'lg:col-span-7',
    'lg:col-span-5 lg:mt-28',
    'lg:col-span-5',
    'lg:col-span-7 lg:mt-28',
]

export default function Projects() {
    const { t } = useTranslation()
    const sectionRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {

                // Heading animation

                gsap.from('.projects-heading', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power3.out',

                    scrollTrigger: {
                        trigger: '.projects-header',
                        start: 'top 85%',
                        once: true,
                    },
                })

                // Project card animation

                gsap.utils
                    .toArray(
                        '.project-reveal',
                        sectionRef.current
                    )
                    .forEach(card => {
                        gsap.from(card, {
                            y: 50,
                            opacity: 0,
                            duration: 0.9,
                            ease: 'power3.out',

                            scrollTrigger: {
                                trigger: card,
                                start: 'top 90%',
                                once: true,
                            },
                        })
                    })

                // Cinematic image reveal

                gsap.utils
                    .toArray(
                        '.project-visual',
                        sectionRef.current
                    )
                    .forEach(visual => {
                        const curtain =
                            visual.querySelector(
                                '.project-curtain'
                            )

                        if (!curtain) return

                        gsap.fromTo(
                            curtain,
                            {
                                scaleX: 1,
                            },
                            {
                                scaleX: 0,
                                duration: 1.1,
                                ease: 'power4.inOut',

                                scrollTrigger: {
                                    trigger: visual,
                                    start: 'top 88%',
                                    once: true,
                                },
                            }
                        )
                    })
            },
            sectionRef.current
        )

        return () => media.revert()
    }, {
        scope: sectionRef,
    })

    return (
        <section
            ref={sectionRef}
            id="work"
            className="
                mx-auto max-w-[1440px]
                border-t border-border
                px-5 py-16
                sm:px-6 sm:py-20
                md:px-10 md:py-24
                lg:px-12 lg:py-32
            "
        >
            {/* Section heading */}

            <div className="
                projects-header mb-12
                sm:mb-16 lg:mb-24
            ">
                <p className="
                    projects-heading font-mono
                    text-xs uppercase
                    tracking-widest text-accent-text
                ">
                    02 / {t('portfolio.label')}
                </p>

                <div className="
                    mt-5 flex flex-wrap
                    items-end justify-between gap-6
                ">
                    <h2 className="
                        projects-heading font-display
                        text-[clamp(2.25rem,6vw,5.5rem)]
                        font-bold leading-none
                        tracking-tighter
                    ">
                        {t('portfolio.heading1')}

                        <span className="
                            block text-accent-text
                        ">
                            {t('portfolio.heading2')}
                        </span>
                    </h2>

                    <p className="
                        projects-heading max-w-sm
                        text-base leading-relaxed
                        text-muted
                    ">
                        {t('portfolio.description')}
                    </p>
                </div>
            </div>

            {/* Portfolio grid */}

            <div className="
                grid grid-cols-1 gap-y-12
                sm:gap-y-16
                lg:grid-cols-12 lg:gap-x-10
                lg:gap-y-20
            ">
                {featuredProjects.map((project, index) => (
                    <div
                        key={project.slug}
                        className={`
                            project-reveal min-w-0
                            ${layout[index % layout.length]}
                        `}
                    >
                        <ProjectCard project={project} />
                    </div>
                ))}
            </div>

            {/* GitHub link */}

            <div className="
                mt-16 flex flex-wrap
                items-center justify-between gap-5
                border-t border-border pt-8
                lg:mt-20
            ">
                <p className="text-sm text-muted">
                    {t('portfolio.moreProjects')}
                </p>

                <a
                    href="https://github.com/GiacomoGaudino"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex items-center gap-3
                        text-sm font-medium
                        transition-colors
                        hover:text-accent-text
                    "
                >
                    <FaGithub
                        size={20}
                        aria-hidden="true"
                    />

                    {t('portfolio.github')}

                    <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                    />
                </a>
            </div>
        </section>
    )
}
