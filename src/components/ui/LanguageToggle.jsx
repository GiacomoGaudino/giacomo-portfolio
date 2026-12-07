
import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
    const { t, i18n } = useTranslation()

    const isItalian = i18n.language === 'it'

    function toggleLanguage() {
        i18n.changeLanguage(isItalian ? 'en' : 'it')
    }

    return (
        <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('language.switch')}
            className="
        flex h-10 items-center justify-center gap-1
        rounded-md px-2 font-mono text-xs
        transition-colors hover:bg-surface
      "
        >
            <span className={isItalian
                ? 'font-bold text-accent-text'
                : 'text-muted'
            }>
                IT
            </span>

            <span className="text-muted">/</span>

            <span className={!isItalian
                ? 'font-bold text-accent-text'
                : 'text-muted'
            }>
                EN
            </span>
        </button>
    )
}
