
import { useTranslation } from 'react-i18next'
import Button from '../components/ui/Button'

export default function NotFound() {
    const { t } = useTranslation()

    return (
        <section
            className="
        flex min-h-[75vh] flex-col
        items-center justify-center
        gap-6 px-6 text-center
      "
        >
            <span
                className="
          font-display text-8xl
          font-bold text-accent-text
          md:text-9xl
        "
            >
                404
            </span>

            <h1 className="font-display text-3xl font-bold">
                {t('common.notFound')}
            </h1>

            <Button href="/" icon>
                {t('common.backHome')}
            </Button>
        </section>
    )
}
