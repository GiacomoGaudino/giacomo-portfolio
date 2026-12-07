
import {
    useLocation,
    useNavigate,
} from 'react-router'

import { useTranslation } from 'react-i18next'

import {
    getLanguageFromPath,
    localizedPath,
} from '../../utils/localizedPath'

export default function LanguageToggle() {
    const { t, i18n } = useTranslation()

    const location = useLocation()
    const navigate = useNavigate()

    const language =
        getLanguageFromPath(location.pathname) ||
        i18n.resolvedLanguage ||
        'it'

    const isItalian = language === 'it'

    function toggleLanguage() {
        const nextLanguage =
            isItalian ? 'en' : 'it'

        const currentPath =
            location.pathname +
            location.search +
            location.hash

        const destination = localizedPath(
            currentPath,
            nextLanguage
        )

        navigate(destination, {
            state: location.state,
        })
    }

    return (
        <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('language.switch')}
            className="
                flex h-10 items-center
                justify-center gap-1
                rounded-md px-2
                font-mono text-xs
                transition-colors
                hover:bg-surface
            "
        >
            <span className={
                isItalian
                    ? 'font-bold text-accent-text'
                    : 'text-muted'
            }>
                IT
            </span>

            <span
                className="text-muted"
                aria-hidden="true"
            >
                /
            </span>

            <span className={
                !isItalian
                    ? 'font-bold text-accent-text'
                    : 'text-muted'
            }>
                EN
            </span>
        </button>
    )
}
