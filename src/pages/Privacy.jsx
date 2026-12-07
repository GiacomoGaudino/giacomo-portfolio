
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'

import Button from '../components/ui/Button'

export default function Privacy() {
    const { t } = useTranslation()

    return (
        <article className="
      mx-auto max-w-4xl
      px-6 py-24 md:px-12
    ">

            <Button href="/" variant="secondary">
                <ArrowLeft size={18} aria-hidden="true" />
                {t('common.backHome')}
            </Button>

            <p className="
        mt-16 font-mono text-xs
        uppercase tracking-widest
        text-accent-text
      ">
                Legal / 01
            </p>

            <h1 className="
        mt-5 font-display text-5xl
        font-bold tracking-tighter
        md:text-7xl
      ">
                Privacy Policy.
            </h1>

            <div className="
        mt-10 rounded-lg border border-border
        bg-surface p-6
        leading-relaxed text-muted
      ">
                {t('privacy.pending')}
            </div>

        </article>
    )
}
