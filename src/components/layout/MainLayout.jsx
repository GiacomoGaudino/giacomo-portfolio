
import { Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'

import Navbar from './Navbar'
import Footer from './Footer'
import PageTransition from './PageTransition'

import ScrollManager from '../ui/ScrollManager'
import BackToTop from '../ui/BackToTop'
import WhatsAppButton from '../ui/WhatsAppButton'

import AnimationRefresh from '../../animations/AnimationRefresh'

import SEOManager from '../seo/SEOManager'

import '../../styles/accessibility.css'

export default function MainLayout() {
    const { i18n } = useTranslation()

    const skipLabel =
        i18n.resolvedLanguage === 'en'
            ? 'Skip to main content'
            : 'Salta al contenuto principale'

    function skipToContent(event) {
        const main = document.getElementById(
            'main-content'
        )

        if (!main) return

        event.preventDefault()

        main.focus({
            preventScroll: true,
        })

        main.scrollIntoView({
            behavior: 'instant',
            block: 'start',
        })
    }

    return (
        <>
            <a
                href="#main-content"
                onClick={skipToContent}
                className="skip-link"
            >
                {skipLabel}
            </a>

            <SEOManager />

            <ScrollManager />

            <AnimationRefresh />

            <Navbar />

            <main
                id="main-content"
                tabIndex={-1}
                className="min-h-screen"
            >
                <PageTransition>
                    <Outlet />
                </PageTransition>
            </main>

            <Footer />

            <WhatsAppButton />

            <BackToTop />
        </>
    )
}
