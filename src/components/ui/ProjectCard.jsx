
import { useState } from 'react'
import Link from './LocalizedLink'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Code2 } from 'lucide-react'

const projectTextColors = {
    'del-velabro': '#505941',
    cartify: '#405774',
    taskflow: '#61527e',
    booknest: '#79583e',
}

export default function ProjectCard({ project }) {
    const { t } = useTranslation()

    const [imageError, setImageError] =
        useState(false)

    const projectTextColor =
        projectTextColors[project.slug] ||
        '#446500'

    return (
        <article
            className="project-card group"
            style={{
                '--project-color': project.color,

                '--project-text-color':
                    projectTextColor,
            }}
        >

            <Link
                to={`/projects/${project.slug}`}
                className="block rounded-lg"
            >

                {/* Project visual */}

                <div
                    className="
                        project-visual relative
                        aspect-[16/10]

                        overflow-hidden rounded-lg
                    "
                    style={{
                        backgroundColor: project.color,
                    }}
                >

                    {!imageError ? (

                        <img
                            src={project.cover}
                            alt={t(
                                `portfolio.items.${project.slug}.imageAlt`
                            )}
                            loading="lazy"
                            decoding="async"
                            width="1600"
                            height="1000"
                            onError={() =>
                                setImageError(true)
                            }
                            className="
                                h-full w-full object-cover

                                transition-transform
                                duration-700 ease-out

                                motion-safe:group-hover:scale-105
                            "
                        />

                    ) : (

                        <div className="
                            flex h-full w-full
                            flex-col items-center
                            justify-center gap-4

                            text-[#101010]
                        ">

                            <Code2
                                size={48}
                                strokeWidth={1}
                                aria-hidden="true"
                            />

                            <span className="
                                font-display text-4xl
                                font-bold tracking-tighter
                            ">
                                {project.name}
                            </span>

                            <span className="
                                font-mono text-[10px]
                                uppercase tracking-widest
                            ">
                                {t('portfolio.preview')}
                            </span>

                        </div>

                    )}

                    {/* Hover overlay */}

                    <div className="
                        pointer-events-none
                        absolute inset-0

                        bg-black/10 opacity-0

                        transition-opacity duration-300

                        group-hover:opacity-100
                    " />

                    {/* Project index */}

                    <span className="
                        absolute left-4 top-4

                        rounded-md bg-[#101010]/85

                        px-3 py-2 font-mono

                        text-xs text-[#f5f5ef]
                    ">
                        {project.id}
                    </span>

                    {/* Action icon */}

                    <span
                        className="
                            project-card-action

                            absolute bottom-4 right-4

                            flex h-12 w-12
                            items-center justify-center

                            rounded-full

                            border border-[#101010]/15

                            transition-transform
                            duration-300

                            motion-safe:group-hover:-translate-y-1
                            motion-safe:group-hover:translate-x-1
                        "
                    >
                        <ArrowUpRight
                            size={24}
                            aria-hidden="true"
                        />
                    </span>

                    {/* Reveal animation */}

                    <div
                        aria-hidden="true"
                        className="
                            project-curtain
                            pointer-events-none

                            absolute inset-0 z-10
                            origin-right
                        "
                    />

                </div>

                {/* Project information */}

                <div className="mt-4">

                    <p className="
                        project-card-category

                        font-mono text-[10px]
                        uppercase tracking-widest
                    ">
                        {t(
                            `portfolio.categories.${project.category}`
                        )}
                    </p>

                    <h3 className="
                        project-card-title

                        mt-2 font-display
                        text-3xl font-bold
                        tracking-tight

                        md:text-4xl
                    ">
                        {project.name}
                    </h3>

                    <p className="
                        mt-2 max-w-xl

                        text-sm leading-relaxed
                        text-muted

                        md:text-base
                    ">
                        {t(
                            `portfolio.items.${project.slug}.summary`
                        )}
                    </p>

                    {/* Technology stack */}

                    <div className="
                        mt-3 flex flex-wrap gap-2
                    ">

                        {project.technologies.map(
                            technology => (

                                <span
                                    key={technology}
                                    className="
                                        rounded-full

                                        border border-border

                                        px-3 py-1

                                        font-mono
                                        text-[10px]
                                        text-muted
                                    "
                                >
                                    {technology}
                                </span>

                            )
                        )}

                    </div>

                </div>

            </Link>

        </article>
    )
}
