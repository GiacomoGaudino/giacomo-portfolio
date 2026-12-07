
import { useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

import Button from '../components/ui/Button'
import NotFound from './NotFound'

const projects = {
    'del-velabro': 'Del Velabro',
    cartify: 'Cartify',
    taskflow: 'TaskFlow',
    booknest: 'BookNest',
}

export default function ProjectDetail() {
    const { slug } = useParams()
    const { t } = useTranslation()

    if (!Object.hasOwn(projects, slug)) {
        return <NotFound />
    }

    return (
        <section
            className="
        mx-auto max-w-[1440px]
        px-6 py-24 md:px-12
      "
        >
            <Button href="/#work" variant="secondary">
                {t('common.backHome')}
            </Button>

            <p
                className="
          mt-16 font-mono text-xs
          uppercase tracking-widest text-accent-text
        "
            >
                {t('common.projectTitle')}
            </p>

            <h1
                className="
          mt-6 font-display
          text-6xl font-bold tracking-tight
          md:text-8xl
        "
            >
                {projects[slug]}
            </h1>

            <p className="mt-8 text-muted">
                {t('common.comingSoon')}
            </p>
        </section>
    )
}
