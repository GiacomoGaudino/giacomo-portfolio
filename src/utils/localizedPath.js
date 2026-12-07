
export const SUPPORTED_LANGUAGES = ['it', 'en']

export const DEFAULT_LANGUAGE = 'it'

export function normalizeLanguage(language) {
    return SUPPORTED_LANGUAGES.includes(language)
        ? language
        : DEFAULT_LANGUAGE
}

export function getLanguageFromPath(pathname) {
    const firstSegment = pathname
        .split('/')
        .filter(Boolean)[0]

    return SUPPORTED_LANGUAGES.includes(firstSegment)
        ? firstSegment
        : null
}

export function getPreferredLanguage() {
    try {
        return normalizeLanguage(
            localStorage.getItem('language')
        )
    } catch {
        return DEFAULT_LANGUAGE
    }
}

export function removeLanguagePrefix(path) {
    return path.replace(
        /^\/(it|en)(?=\/|[?#]|$)/,
        ''
    ) || '/'
}

export function localizedPath(
    path = '/',
    language = DEFAULT_LANGUAGE
) {
    if (
        !path.startsWith('/') ||
        path.startsWith('//')
    ) {
        return path
    }

    const lang = normalizeLanguage(language)

    let normalizedPath =
        removeLanguagePrefix(path)

    if (!normalizedPath.startsWith('/')) {
        normalizedPath = `/${normalizedPath}`
    }

    return `/${lang}${normalizedPath}`
}
