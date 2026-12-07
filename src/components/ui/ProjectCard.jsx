
import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Code2 } from 'lucide-react'

export default function ProjectCard({ project }) {
    const { t } = useTranslation()
    const [imageError, setImageError] = useState(false)

    return (
        <article className="project-card group">

            <Link
                to={`/projects/${project.slug}`}
                className="block rounded-lg"
            >
                {/* Project visual */}

                <div
                    className="
            project-visual relative aspect-[16/10]
            overflow-hidden rounded-lg
          "
                    style={{ backgroundColor: project.color }}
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
                            onError={() => setImageError(true)}
                            className="
                h-full w-full object-cover
                transition-transform duration-700
                ease-out group-hover:scale-105
              "
                        />
                    ) : (
                        <div
                            className="
                flex h-full w-full
                flex-col items-center justify-center
                gap-4 text-[#101010]
              "
                        >
                            <Code2 size={48} strokeWidth={1} />

                            <span
                                className="
                  font-display text-4xl
                  font-bold tracking-tighter
                "
                            >
                                {project.name}
                            </span>

                            <span
                                className="
                  font-mono text-[10px]
                  uppercase tracking-widest
                "
                            >
                                {t('portfolio.preview')}
                            </span>
                        </div>
                    )}

                    {/* Hover overlay */}

                    <div
                        className="
              pointer-events-none absolute inset-0
              bg-black/10 opacity-0
              transition-opacity duration-300
              group-hover:opacity-100
            "
                    />

                    {/* Project index */}

                    <span
                        className="
              absolute left-4 top-4
              rounded-md bg-[#101010]/85
              px-3 py-2 font-mono
              text-xs text-[#f5f5ef]
            "
                    >
                        {project.id}
                    </span>

                    {/* Action icon */}

                    <span
                        className="
              absolute bottom-4 right-4
              flex h-12 w-12 items-center
              justify-center rounded-full
              bg-accent text-accent-foreground
              transition-transform duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
                    >
                        <ArrowUpRight
                            size={24}
                            aria-hidden="true"
                        />
                    </span>
                    <div
                        aria-hidden="true"
                        className="
    project-curtain pointer-events-none
    absolute inset-0 z-10
    origin-right bg-accent
  "
                    />
                </div>

                {/* Project information */}

                <div className="mt-5">

                    <p
                        className="
              font-mono text-[10px] uppercase
              tracking-widest text-accent-text
            "
                    >
                        {t(`portfolio.categories.${project.category}`)}
                    </p>

                    <h3
                        className="
              mt-2 font-display text-3xl
              font-bold tracking-tight
              transition-colors
              group-hover:text-accent-text
              md:text-4xl
            "
                    >
                        {project.name}
                    </h3>

                    <p
                        className="
              mt-3 max-w-xl text-sm
              leading-relaxed text-muted
              md:text-base
            "
                    >
                        {t(
                            `portfolio.items.${project.slug}.summary`
                        )}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map(technology => (
                            <span
                                key={technology}
                                className="
                  rounded-full border border-border
                  px-3 py-1 font-mono
                  text-[10px] text-muted
                "
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                </div>
            </Link>
        </article>
    )
}
