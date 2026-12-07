
import { useState } from 'react'
import { useParams } from 'react-router'
import Link from '../components/ui/LocalizedLink'
import { useTranslation } from 'react-i18next'

import {
    ArrowLeft,
    ArrowUpRight,
    Check,
    Code2,
    Globe,
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import {
    getProjectBySlug,
    getNextProject,
} from '../data/projects'

import Button from '../components/ui/Button'
import NotFound from './NotFound'

function ProjectImage({ src, alt, color, name }) {
    const [failed, setFailed] = useState(false)

    if (failed) {
        return (
            <div
                className="
                    flex aspect-[16/10]
                    flex-col items-center
                    justify-center gap-4
                    rounded-lg text-[#101010]
                "
                style={{ backgroundColor: color }}
            >
                <Code2 size={64} strokeWidth={1} />

                <span className="
                    px-4 text-center font-display
                    text-2xl font-bold
                    tracking-tighter sm:text-4xl
                ">
                    {name}
                </span>
            </div>
        )
    }

    return (
        <img
            src={src}
            alt={alt}
            width="1600"
            height="1000"
            decoding="async"
            onError={() => setFailed(true)}
            className="
                h-auto w-full rounded-lg
            "
        />
    )
}

function GalleryImage({ src, alt }) {
    const [failed, setFailed] = useState(false)

    if (failed) return null

    return (
        <figure className={`
            overflow-hidden rounded-lg
            border border-border bg-surface

            ${src.includes('mobile')
                ? 'mx-auto max-w-sm md:col-span-2'
                : ''
            }
        `}>
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="
                    h-auto w-full object-contain
                "
            />
        </figure>
    )
}

export default function ProjectDetail() {
    const { slug } = useParams()
    const { t } = useTranslation()

    const project = getProjectBySlug(slug)
    const nextProject = getNextProject(slug)

    if (!project) {
        return <NotFound />
    }

    const translationKey =
        `portfolio.items.${project.slug}`

    const features = t(
        `${translationKey}.features`,
        { returnObjects: true }
    )

    return (
        <article className="
            mx-auto max-w-[1440px]
            px-5 pb-16 pt-10
            sm:px-6 sm:pb-20
            md:px-10 md:pb-24
            lg:px-12 lg:pt-20
        ">
            {/* Back navigation */}

            <Link
                to="/#work"
                className="
                    inline-flex items-center gap-3
                    text-sm text-muted
                    transition-colors
                    hover:text-accent-text
                "
            >
                <ArrowLeft
                    size={18}
                    aria-hidden="true"
                />

                {t('portfolio.detail.back')}
            </Link>

            {/* Project header */}

            <header className="
                mb-10 mt-12
                md:mb-12 md:mt-16
            ">
                <p className="
                    font-mono text-xs uppercase
                    tracking-widest text-accent-text
                ">
                    {project.id} / {' '}

                    {t(
                        `portfolio.categories.${project.category}`
                    )}
                </p>

                <h1 className="
                    mt-5 font-display
                    text-[clamp(2.75rem,10vw,9rem)]
                    font-bold leading-none
                    tracking-tighter break-words
                ">
                    {project.name}

                    <span className="text-accent-text">
                        .
                    </span>
                </h1>

                <p className="
                    mt-6 max-w-2xl text-base
                    leading-relaxed text-muted
                    sm:text-lg md:mt-8 md:text-xl
                ">
                    {t(`${translationKey}.summary`)}
                </p>

                {/* Project links */}

                <div className="
                    mt-8 flex flex-wrap gap-4
                ">
                    {project.github && (
                        <Button
                            href={project.github}
                            variant="secondary"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaGithub
                                size={18}
                                aria-hidden="true"
                            />

                            {t('portfolio.detail.repository')}

                            <ArrowUpRight
                                size={16}
                                aria-hidden="true"
                            />
                        </Button>
                    )}

                    {project.live && (
                        <Button
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            icon
                        >
                            <Globe
                                size={18}
                                aria-hidden="true"
                            />

                            {t('portfolio.detail.live')}
                        </Button>
                    )}
                </div>

                {/* Project metadata */}

                <dl className="
                    mt-10 grid gap-8
                    border-y border-border py-8
                    sm:grid-cols-2
                    lg:mt-12 lg:grid-cols-3
                ">
                    <div>
                        <dt className="
                            font-mono text-[10px]
                            uppercase tracking-widest
                            text-muted
                        ">
                            {t('portfolio.detail.role')}
                        </dt>

                        <dd className="mt-3 font-medium">
                            {t('portfolio.detail.roleValue')}
                        </dd>
                    </div>

                    <div>
                        <dt className="
                            font-mono text-[10px]
                            uppercase tracking-widest
                            text-muted
                        ">
                            {t('portfolio.detail.type')}
                        </dt>

                        <dd className="mt-3 font-medium">
                            {t(
                                `portfolio.types.${project.type}`
                            )}
                        </dd>
                    </div>

                    <div>
                        <dt className="
                            font-mono text-[10px]
                            uppercase tracking-widest
                            text-muted
                        ">
                            {t(
                                'portfolio.detail.technologies'
                            )}
                        </dt>

                        <dd className="
                            mt-3 flex flex-wrap gap-2
                        ">
                            {project.technologies.map(
                                technology => (
                                    <span
                                        key={technology}
                                        className="
                                            rounded-full
                                            border border-border
                                            px-3 py-1 font-mono
                                            text-[10px] text-muted
                                        "
                                    >
                                        {technology}
                                    </span>
                                )
                            )}
                        </dd>
                    </div>
                </dl>
            </header>

            {/* Cover */}

            <ProjectImage
                key={project.slug}
                src={project.cover}
                alt={t(`${translationKey}.imageAlt`)}
                color={project.color}
                name={project.name}
            />

            {/* Challenge and solution */}

            <div className="
                grid gap-12 py-16
                md:py-24
                lg:grid-cols-2 lg:gap-20
            ">
                {['challenge', 'solution'].map(
                    (item, index) => (
                        <section key={item}>

                            <p className="
                                font-mono text-xs
                                uppercase tracking-widest
                                text-accent-text
                            ">
                                0{index + 1}
                            </p>

                            <h2 className="
                                mt-4 font-display
                                text-3xl font-bold
                                tracking-tight
                                md:text-4xl
                            ">
                                {t(
                                    `portfolio.detail.${item}`
                                )}
                            </h2>

                            <p className="
                                mt-6 text-base
                                leading-relaxed
                                text-muted md:text-lg
                            ">
                                {t(
                                    `${translationKey}.${item}`
                                )}
                            </p>
                        </section>
                    )
                )}
            </div>

            {/* Key features */}

            <section className="
                border-y border-border
                py-12 md:py-16
            ">
                <p className="
                    font-mono text-xs
                    tracking-widest text-accent-text
                ">
                    03
                </p>

                <h2 className="
                    mt-4 font-display
                    text-3xl font-bold
                    tracking-tight md:text-4xl
                ">
                    {t('portfolio.detail.features')}
                </h2>

                <ul className="
                    mt-8 grid gap-4
                    md:mt-10 md:grid-cols-2
                ">
                    {Array.isArray(features) &&
                        features.map(feature => (
                            <li
                                key={feature}
                                className="
                                    flex items-center gap-4
                                    rounded-lg
                                    border border-border
                                    bg-surface p-4 md:p-5
                                "
                            >
                                <Check
                                    size={20}
                                    className="
                                        shrink-0
                                        text-accent-text
                                    "
                                    aria-hidden="true"
                                />

                                <span className="
                                    text-sm md:text-base
                                ">
                                    {feature}
                                </span>
                            </li>
                        ))}
                </ul>
            </section>

            {/* Gallery */}

            <section className="py-16 md:py-24">

                <p className="
                    font-mono text-xs
                    tracking-widest text-accent-text
                ">
                    04
                </p>

                <h2 className="
                    mb-8 mt-4 font-display
                    text-3xl font-bold
                    tracking-tight
                    md:mb-10 md:text-4xl
                ">
                    {t('portfolio.detail.gallery')}
                </h2>

                <div className="
                    grid grid-cols-1
                    items-start gap-6
                    md:grid-cols-2
                ">
                    {project.gallery.map((image, index) => (
                        <GalleryImage
                            key={image}
                            src={image}
                            alt={
                                `${t(
                                    `${translationKey}.imageAlt`
                                )} ${index + 1}`
                            }
                        />
                    ))}
                </div>

            </section>

            {/* Contact CTA */}

            <section className="
                rounded-xl bg-accent
                px-5 py-10 text-accent-foreground
                sm:px-8 sm:py-12
                md:px-12 md:py-16
            ">
                <h2 className="
                    max-w-2xl font-display
                    text-[clamp(2rem,5vw,3.75rem)]
                    font-bold tracking-tight
                ">
                    {t('portfolio.detail.contact')}
                </h2>

                <Button
                    href="/#contact-form"
                    icon
                    magnetic
                    className="
                        mt-8 bg-[#101010]!
                        text-[#f5f5ef]!
                    "
                >
                    {t('portfolio.detail.contactCta')}
                </Button>
            </section>

            {/* Next project */}

            {nextProject && (
                <Link
                    to={`/projects/${nextProject.slug}`}
                    className="
                        group mt-16 block
                        border-t border-border pt-10
                        md:mt-20
                    "
                >
                    <p className="
                        font-mono text-xs uppercase
                        tracking-widest text-muted
                    ">
                        {t('portfolio.detail.next')}
                        {' / '}
                        {nextProject.id}
                    </p>

                    <div className="
                        mt-5 flex items-center
                        justify-between gap-4
                        md:gap-6
                    ">
                        <h2 className="
                            min-w-0 break-words
                            font-display
                            text-[clamp(2rem,6vw,4.5rem)]
                            font-bold tracking-tighter
                            transition-colors
                            group-hover:text-accent-text
                        ">
                            {nextProject.name}
                        </h2>

                        <ArrowUpRight
                            className="
                                h-8 w-8 shrink-0
                                text-accent-text
                                transition-transform
                                duration-300
                                group-hover:-translate-y-2
                                group-hover:translate-x-2
                                md:h-12 md:w-12
                            "
                            aria-hidden="true"
                        />
                    </div>
                </Link>
            )}
        </article>
    )
}
