
import { useLayoutEffect } from 'react'
import {
    Navigate,
    useLocation,
    useParams,
} from 'react-router'

import { useTranslation } from 'react-i18next'

import MainLayout from './MainLayout'
import PageLoader from '../ui/PageLoader'

import {
    SUPPORTED_LANGUAGES,
    getPreferredLanguage,
    localizedPath,
} from '../../utils/localizedPath'

export function LegacyRedirect() {
    const location = useLocation()

    const language =
        getPreferredLanguage()

    const destination = localizedPath(
        location.pathname +
        location.search +
        location.hash,
        language
    )

    return (
        <Navigate
            to={destination}
            replace
            state={location.state}
        />
    )
}

export default function LocalizedLayout() {
    const { language } = useParams()
    const { i18n } = useTranslation()

    const isSupported =
        SUPPORTED_LANGUAGES.includes(language)

    useLayoutEffect(() => {
        if (!isSupported) return

        document.documentElement.lang =
            language

        if (i18n.language !== language) {
            i18n.changeLanguage(language)
        }
    }, [
        language,
        isSupported,
        i18n,
    ])

    if (!isSupported) {
        return <LegacyRedirect />
    }

    if (i18n.resolvedLanguage !== language) {
        return <PageLoader />
    }

    return <MainLayout />
}
