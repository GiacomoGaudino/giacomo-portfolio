
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import it from './locales/it.json'
import en from './locales/en.json'

const savedLanguage = localStorage.getItem('language')

const defaultLanguage = ['it', 'en'].includes(savedLanguage)
    ? savedLanguage
    : 'it'

i18n
    .use(initReactI18next)
    .init({
        resources: {
            it: { translation: it },
            en: { translation: en },
        },

        lng: defaultLanguage,
        fallbackLng: 'en',
        supportedLngs: ['it', 'en'],

        interpolation: {
            escapeValue: false,
        },
    })

document.documentElement.lang = defaultLanguage

i18n.on('languageChanged', (language) => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
})

export default i18n
