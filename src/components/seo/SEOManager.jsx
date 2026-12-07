
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import { getProjectBySlug } from '../../data/projects'
import { site } from '../../config/site'

/* ========================================
   SEO CONFIGURATION
   ======================================== */

const SITE_NAME = 'Giacomo Gaudino'

const DEFAULT_SEO_IMAGE =
    '/images/brand/og-image.jpg'

const SEO_IMAGE =
    import.meta.env.VITE_SEO_IMAGE ||
    DEFAULT_SEO_IMAGE

function normalizeSiteUrl(value) {
    if (!value) return ''

    try {
        const url = new URL(value.trim())

        if (!['http:', 'https:'].includes(url.protocol)) {
            return ''
        }

        if (url.username || url.password) {
            return ''
        }

        return url.origin

    } catch {
        return ''
    }
}

const SITE_URL = normalizeSiteUrl(
    import.meta.env.VITE_SITE_URL
)

const IS_PRODUCTION =
    import.meta.env.PROD


/* ========================================
   LOCALIZED SEO COPY
   ======================================== */

const translations = {
    it: {
        homeTitle:
            'Giacomo Gaudino | Sviluppatore Web Freelance',

        homeDescription:
            'Sviluppatore web freelance specializzato in landing page, siti web professionali, e-commerce e applicazioni web personalizzate.',

        projectSuffix:
            'Case Study | Giacomo Gaudino',

        projectDescription:
            'Scopri il progetto, le tecnologie utilizzate e il processo di sviluppo.',

        privacyTitle:
            'Informativa sulla privacy | Giacomo Gaudino',

        privacyDescription:
            'Informazioni sul trattamento dei dati personali.',

        notFoundTitle:
            'Pagina non trovata | Giacomo Gaudino',

        notFoundDescription:
            'La pagina richiesta non è disponibile.',

        jobTitle:
            'Sviluppatore Web Freelance',

        imageAlt:
            'Giacomo Gaudino, sviluppatore web freelance. Good design. Better code. Logo Digital Grid e sfera digitale di particelle.',
    },

    en: {
        homeTitle:
            'Giacomo Gaudino | Freelance Web Developer',

        homeDescription:
            'Freelance web developer specializing in landing pages, professional websites, e-commerce and custom web applications.',

        projectSuffix:
            'Case Study | Giacomo Gaudino',

        projectDescription:
            'Explore the project, its technology stack and development process.',

        privacyTitle:
            'Privacy Policy | Giacomo Gaudino',

        privacyDescription:
            'Information about personal data processing.',

        notFoundTitle:
            'Page Not Found | Giacomo Gaudino',

        notFoundDescription:
            'The requested page is not available.',

        jobTitle:
            'Freelance Web Developer',

        imageAlt:
            'Giacomo Gaudino, freelance web developer. Good design. Better code. Digital Grid logo and digital particle sphere.',
    },
}


/* ========================================
   ROUTE RESOLUTION
   ======================================== */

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

    const isHome =
        segments.length === 0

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
    if (!SITE_URL) return ''

    return `${SITE_URL}/${language}${path}`
}


/* ========================================
   META TAG MANAGEMENT
   ======================================== */

function setMeta(attribute, key, content) {
    const elements = document.head.querySelectorAll(
        `meta[${attribute}="${key}"]`
    )

    let element = elements[0]

    elements.forEach((item, index) => {
        if (index > 0) {
            item.remove()
        }
    })

    if (
        content === undefined ||
        content === null ||
        content === ''
    ) {
        element?.remove()
        return
    }

    if (!element) {
        element = document.createElement('meta')

        element.setAttribute(attribute, key)

        document.head.appendChild(element)
    }

    element.setAttribute(
        'content',
        String(content)
    )
}


/* ========================================
   CANONICAL URL
   ======================================== */

function setCanonical(url) {
    const elements = document.head.querySelectorAll(
        'link[rel="canonical"]'
    )

    let element = elements[0]

    elements.forEach((item, index) => {
        if (index > 0) {
            item.remove()
        }
    })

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


/* ========================================
   INTERNATIONAL SEO
   ======================================== */

function setAlternateLanguages(path, enabled) {
    document.head
        .querySelectorAll('link[rel="alternate"][hreflang]')
        .forEach(element => element.remove())

    if (!enabled || !SITE_URL) return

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


/* ========================================
   STRUCTURED DATA
   ======================================== */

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


/* ========================================
   SOCIAL IMAGE RESOLUTION
   ======================================== */

function resolveImage() {
    try {
        const baseUrl =
            SITE_URL ||
            window.location.origin

        const url = new URL(
            SEO_IMAGE,
            `${baseUrl}/`
        )

        if (!['http:', 'https:'].includes(url.protocol)) {
            return ''
        }

        return url.href

    } catch {
        return ''
    }
}


/* ========================================
   SEO MANAGER
   ======================================== */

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

        const isKnownPage =
            isHome ||
            isPrivacy ||
            Boolean(project)

        let title
        let description

        /* Resolve page metadata */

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


        /* Indexing configuration */

        const indexable =
            IS_PRODUCTION &&
            Boolean(SITE_URL) &&
            (isHome || Boolean(project))

        const canonical =
            SITE_URL && isKnownPage
                ? getLocalizedUrl(path, language)
                : ''

        const image =
            isKnownPage
                ? resolveImage()
                : ''

        const isDefaultImage =
            SEO_IMAGE === DEFAULT_SEO_IMAGE

        const locale =
            language === 'it'
                ? 'it_IT'
                : 'en_US'

        const alternateLocale =
            language === 'it'
                ? 'en_US'
                : 'it_IT'


        /* Document metadata */

        document.title = title

        document.documentElement.lang =
            language

        setMeta(
            'name',
            'description',
            description
        )

        setMeta(
            'name',
            'robots',
            indexable
                ? 'index, follow, max-image-preview:large'
                : 'noindex, follow'
        )

        setMeta(
            'name',
            'author',
            SITE_NAME
        )

        setCanonical(canonical)

        setAlternateLanguages(
            path,
            indexable
        )


        /* Open Graph */

        setMeta(
            'property',
            'og:title',
            title
        )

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
            locale
        )

        setMeta(
            'property',
            'og:locale:alternate',
            isKnownPage
                ? alternateLocale
                : ''
        )

        setMeta(
            'property',
            'og:url',
            canonical
        )

        setMeta(
            'property',
            'og:image',
            image
        )

        setMeta(
            'property',
            'og:image:secure_url',
            image.startsWith('https://')
                ? image
                : ''
        )

        setMeta(
            'property',
            'og:image:type',
            image && isDefaultImage
                ? 'image/jpeg'
                : ''
        )

        setMeta(
            'property',
            'og:image:width',
            image && isDefaultImage
                ? '1200'
                : ''
        )

        setMeta(
            'property',
            'og:image:height',
            image && isDefaultImage
                ? '630'
                : ''
        )

        setMeta(
            'property',
            'og:image:alt',
            image && isDefaultImage
                ? copy.imageAlt
                : ''
        )


        /* Twitter / X cards */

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

        setMeta(
            'name',
            'twitter:image:alt',
            image && isDefaultImage
                ? copy.imageAlt
                : ''
        )


        /* Structured data */

        const sameAs = [
            site.github,
            site.linkedin,
        ].filter(Boolean)

        if (isHome && SITE_URL) {
            setStructuredData({
                '@context': 'https://schema.org',

                '@graph': [
                    {
                        '@type': 'Person',

                        '@id': `${SITE_URL}/#person`,

                        name: SITE_NAME,

                        url: getLocalizedUrl('/', 'it'),

                        jobTitle: copy.jobTitle,

                        description:
                            copy.homeDescription,

                        ...(sameAs.length
                            ? { sameAs }
                            : {}),

                        knowsAbout: [
                            'Web Development',
                            'HTML',
                            'CSS',
                            'JavaScript',
                            'React',
                            'Vue.js',
                            'Laravel',
                            'PHP',
                            'MySQL',
                            'Web Design',
                            'E-commerce',
                        ],
                    },

                    {
                        '@type': 'WebSite',

                        '@id': `${SITE_URL}/#website`,

                        url: `${SITE_URL}/`,

                        name: SITE_NAME,

                        description:
                            copy.homeDescription,

                        inLanguage: [
                            'it-IT',
                            'en',
                        ],

                        publisher: {
                            '@id':
                                `${SITE_URL}/#person`,
                        },
                    },

                    {
                        '@type': 'WebPage',

                        '@id': `${canonical}#webpage`,

                        url: canonical,

                        name: title,

                        description,

                        inLanguage:
                            language === 'it'
                                ? 'it-IT'
                                : 'en',

                        isPartOf: {
                            '@id':
                                `${SITE_URL}/#website`,
                        },

                        about: {
                            '@id':
                                `${SITE_URL}/#person`,
                        },
                    },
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
