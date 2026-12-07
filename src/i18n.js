
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import it from './locales/it.json'
import en from './locales/en.json'

import {
    getLanguageFromPath,
    getPreferredLanguage,
    normalizeLanguage,
} from './utils/localizedPath'

const initialLanguage =
    getLanguageFromPath(window.location.pathname) ||
    getPreferredLanguage()

function synchronizeLanguage(language) {
    const normalized =
        normalizeLanguage(language)

    document.documentElement.lang = normalized

    try {
        localStorage.setItem(
            'language',
            normalized
        )
    } catch {
        // Storage may be unavailable
    }
}

i18n
    .use(initReactI18next)
    .init({
        resources: {
            it: { translation: it },
            en: { translation: en },
        },

        lng: initialLanguage,
        fallbackLng: 'en',
        supportedLngs: ['it', 'en'],

        interpolation: {
            escapeValue: false,
        },
    })

synchronizeLanguage(initialLanguage)

i18n.on(
    'languageChanged',
    synchronizeLanguage
)

export default i18n
