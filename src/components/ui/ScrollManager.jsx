
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

import {
    getLanguageFromPath,
    removeLanguagePrefix,
} from '../../utils/localizedPath'

export default function ScrollManager() {
    const {
        pathname,
        hash,
        key,
    } = useLocation()

    const previousLocationRef = useRef(null)

    useEffect(() => {
        const previous =
            previousLocationRef.current

        const current = {
            pathname,
            hash,
            language:
                getLanguageFromPath(pathname),
        }

        previousLocationRef.current =
            current

        const isLanguageChange =
            previous &&
            previous.language !== current.language &&
            removeLanguagePrefix(previous.pathname) ===
            removeLanguagePrefix(current.pathname) &&
            previous.hash === current.hash

        if (isLanguageChange && !hash) {
            return
        }

        const reducedMotion =
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches

        const frame =
            requestAnimationFrame(() => {

                if (hash) {
                    let elementId = hash.slice(1)

                    try {
                        elementId =
                            decodeURIComponent(elementId)
                    } catch {
                        // Keep the original anchor
                    }

                    const element =
                        document.getElementById(
                            elementId
                        )

                    if (element) {
                        element.scrollIntoView({
                            behavior: reducedMotion
                                ? 'instant'
                                : 'smooth',

                            block: 'start',
                        })

                        return
                    }
                }

                window.scrollTo({
                    top: 0,
                    behavior: 'instant',
                })
            })

        return () =>
            cancelAnimationFrame(frame)

    }, [
        pathname,
        hash,
        key,
    ])

    return null
}
