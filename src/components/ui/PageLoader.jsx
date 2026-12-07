
import { useTranslation } from 'react-i18next'

export default function PageLoader() {
    const { i18n } = useTranslation()

    const label = i18n.resolvedLanguage === 'it'
        ? 'Caricamento pagina...'
        : 'Loading page...'

    return (
        <div
            role="status"
            className="
                flex min-h-[65vh] flex-col
                items-center justify-center
                gap-6 px-6
            "
        >
            <div
                aria-hidden="true"
                className="
                    h-10 w-10 rounded-full
                    border-2 border-border
                    border-t-accent-text
                    motion-safe:animate-spin
                "
            />

            <span className="
                font-mono text-xs
                uppercase tracking-widest
                text-muted
            ">
                {label}
            </span>
        </div>
    )
}
