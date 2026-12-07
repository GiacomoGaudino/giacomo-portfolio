
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import { getProjectBySlug } from '../../data/projects'
import { site } from '../../config/site'

const SITE_NAME = 'Giacomo'

const SITE_URL = (
    import.meta.env.VITE_SITE_URL || ''
).replace(/\/+$/, '')

const SEO_IMAGE =
    import.meta.env.VITE_SEO_IMAGE || ''

const translations = {
    it: {
        homeTitle:
            'Giacomo | Sviluppatore Web Freelance',

        homeDescription:
            'Sviluppatore web freelance specializzato in landing page, siti web professionali, e-commerce e applicazioni web personalizzate.',

        projectSuffix:
            'Case Study | Giacomo',

        projectDescription:
            'Scopri il progetto, le tecnologie utilizzate e il processo di sviluppo.',

        privacyTitle:
            'Informativa sulla privacy | Giacomo',

        privacyDescription:
            'Informazioni sul trattamento dei dati personali.',

        notFoundTitle:
            'Pagina non trovata | Giacomo',

        notFoundDescription:
            'La pagina richiesta non è disponibile.',

        jobTitle:
            'Sviluppatore Web Freelance',
    },

    en: {
        homeTitle:
            'Giacomo | Freelance Web Developer',

        homeDescription:
            'Freelance web developer specializing in landing pages, professional websites, e-commerce and custom web applications.',

        projectSuffix:
            'Case Study | Giacomo',

        projectDescription:
            'Explore the project, its technology stack and development process.',

        privacyTitle:
            'Privacy Policy | Giacomo',

        privacyDescription:
            'Information about personal data processing.',

        notFoundTitle:
            'Page Not Found | Giacomo',

        notFoundDescription:
            'The requested page is not available.',

        jobTitle:
            'Freelance Web Developer',
    },
}

function getPageInfo(pathname, fallbackLanguage) {
    const segments = pathname
        .split('/')
        .filter(Boolean)

    let language =
        fallbackLanguage === 'en'
            ? 'en'
            : 'it'

    if (['it', 'en'].includes(segments[0])) {
        language = segments.shift()
    }

    const path = segments.length
        ? `/${segments.join('/')}`
        : '/'

    const isHome = segments.length === 0

    const isPrivacy =
        segments.length === 1 &&
        segments[0] === 'privacy'

    const project =
        segments.length === 2 &&
            segments[0] === 'projects'
            ? getProjectBySlug(segments[1])
            : null

    return {
        language,
        path,
        isHome,
        isPrivacy,
        project,
    }
}

function getLocalizedUrl(path, language) {
    return `${SITE_URL}/${language}${path}`
}

function setMeta(attribute, key, content) {
    let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
    )

    if (!content) {
        element?.remove()
        return
    }

    if (!element) {
        element = document.createElement('meta')

        element.setAttribute(attribute, key)

        document.head.appendChild(element)
    }

    element.setAttribute('content', content)
}

function setCanonical(url) {
    let element = document.head.querySelector(
        'link[rel="canonical"]'
    )

    if (!url) {
        element?.remove()
        return
    }

    if (!element) {
        element = document.createElement('link')
        element.rel = 'canonical'

        document.head.appendChild(element)
    }

    element.href = url
}

function setAlternateLanguages(path, enabled) {
    document.head
        .querySelectorAll('link[data-site-hreflang]')
        .forEach(element => element.remove())

    if (!enabled) return

    const alternatives = [
        {
            code: 'it',
            url: getLocalizedUrl(path, 'it'),
        },
        {
            code: 'en',
            url: getLocalizedUrl(path, 'en'),
        },
        {
            code: 'x-default',
            url: getLocalizedUrl(path, 'it'),
        },
    ]

    alternatives.forEach(({ code, url }) => {
        const element =
            document.createElement('link')

        element.rel = 'alternate'
        element.hreflang = code
        element.href = url

        element.setAttribute(
            'data-site-hreflang',
            'true'
        )

        document.head.appendChild(element)
    })
}

function setStructuredData(data) {
    let element = document.getElementById(
        'site-structured-data'
    )

    if (!data) {
        element?.remove()
        return
    }

    if (!element) {
        element = document.createElement('script')

        element.id = 'site-structured-data'
        element.type = 'application/ld+json'

        document.head.appendChild(element)
    }

    element.textContent =
        JSON.stringify(data)
}

function resolveImage() {
    if (!SITE_URL || !SEO_IMAGE) {
        return ''
    }

    try {
        return new URL(
            SEO_IMAGE,
            `${SITE_URL}/`
        ).href
    } catch {
        return ''
    }
}

export default function SEOManager() {
    const { pathname } = useLocation()
    const { i18n } = useTranslation()

    const currentLanguage =
        i18n.resolvedLanguage || 'it'

    useEffect(() => {
        const {
            language,
            path,
            isHome,
            isPrivacy,
            project,
        } = getPageInfo(
            pathname,
            currentLanguage
        )

        const copy = translations[language]

        const translate =
            i18n.getFixedT(language)

        let title
        let description

        if (isHome) {
            title = copy.homeTitle
            description = copy.homeDescription

        } else if (project) {
            title =
                `${project.name} | ${copy.projectSuffix}`

            description = translate(
                `portfolio.items.${project.slug}.summary`,
                {
                    defaultValue:
                        copy.projectDescription,
                }
            )

        } else if (isPrivacy) {
            title = copy.privacyTitle
            description = copy.privacyDescription

        } else {
            title = copy.notFoundTitle
            description = copy.notFoundDescription
        }

        const indexable =
            Boolean(SITE_URL) &&
            (isHome || Boolean(project))

        const canonical = indexable
            ? getLocalizedUrl(path, language)
            : ''

        const image = resolveImage()

        document.title = title

        document.documentElement.lang =
            language

        // Essential metadata

        setMeta('name', 'description', description)

        setMeta(
            'name',
            'robots',
            indexable
                ? 'index, follow'
                : 'noindex, follow'
        )

        setCanonical(canonical)

        setAlternateLanguages(
            path,
            indexable
        )

        // Open Graph

        setMeta('property', 'og:title', title)

        setMeta(
            'property',
            'og:description',
            description
        )

        setMeta(
            'property',
            'og:site_name',
            SITE_NAME
        )

        setMeta(
            'property',
            'og:type',
            'website'
        )

        setMeta(
            'property',
            'og:locale',
            language === 'it'
                ? 'it_IT'
                : 'en_US'
        )

        setMeta('property', 'og:url', canonical)
        setMeta('property', 'og:image', image)

        // Twitter cards

        setMeta(
            'name',
            'twitter:card',
            image
                ? 'summary_large_image'
                : 'summary'
        )

        setMeta(
            'name',
            'twitter:title',
            title
        )

        setMeta(
            'name',
            'twitter:description',
            description
        )

        setMeta(
            'name',
            'twitter:image',
            image
        )

        // Structured data

        const sameAs = [
            site.github,
            site.linkedin,
        ].filter(Boolean)

        if (isHome && SITE_URL) {
            setStructuredData({
                '@context': 'https://schema.org',

                '@type': 'Person',

                '@id': `${SITE_URL}/#person`,

                name: SITE_NAME,

                url: canonical,

                jobTitle: copy.jobTitle,

                description:
                    copy.homeDescription,

                ...(sameAs.length
                    ? { sameAs }
                    : {}),

                knowsAbout: [
                    'Web Development',
                    'JavaScript',
                    'React',
                    'Laravel',
                    'PHP',
                    'Web Design',
                ],
            })
        } else {
            setStructuredData(null)
        }

    }, [
        pathname,
        currentLanguage,
        i18n,
    ])

    return null
}
