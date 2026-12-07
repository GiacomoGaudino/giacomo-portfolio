
import { forwardRef } from 'react'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import {
    getLanguageFromPath,
    localizedPath,
} from '../../utils/localizedPath'

const LocalizedLink = forwardRef(
    function LocalizedLink(
        { to, ...props },
        ref
    ) {
        const { pathname } = useLocation()
        const { i18n } = useTranslation()

        const language =
            getLanguageFromPath(pathname) ||
            i18n.resolvedLanguage ||
            'it'

        let destination = to

        if (typeof to === 'string') {
            destination = localizedPath(
                to,
                language
            )
        } else if (to?.pathname) {
            destination = {
                ...to,

                pathname: localizedPath(
                    to.pathname,
                    language
                ),
            }
        }

        return (
            <Link
                ref={ref}
                to={destination}
                {...props}
            />
        )
    }
)

export default LocalizedLink
