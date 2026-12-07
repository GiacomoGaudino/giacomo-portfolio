
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

import {
    getLanguageFromPath,
    removeLanguagePrefix,
} from '../../utils/localizedPath'

const SECTION_ANCHORS = [
    'work',
    'about',
    'services',
    'process',
    'faq',
    'contact',
]

function scrollToAnchor(element, elementId, reducedMotion) {
    const behavior = reducedMotion
        ? 'instant'
        : 'smooth'

    // Preserve direct navigation to the contact form

    if (elementId === 'contact-form') {
        element.scrollIntoView({
            behavior,
            block: 'start',
            inline: 'nearest',
        })

        return
    }

    // Account for internal section spacing
    // and the sticky navigation bar

    if (SECTION_ANCHORS.includes(elementId)) {
        const navbar =
            document.querySelector('header') ||
            document.querySelector('nav')

        const navbarHeight =
            navbar?.getBoundingClientRect().height || 80

        const viewportGap =
            window.innerWidth < 768 ? 24 : 40

        const sectionPadding =
            parseFloat(
                window.getComputedStyle(element).paddingTop
            ) || 0

        const sectionTop =
            element.getBoundingClientRect().top +
            window.scrollY

        const targetPosition =
            sectionTop +
            sectionPadding -
            navbarHeight -
            viewportGap

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior,
        })

        return
    }

    // Default behavior for other anchors

    element.scrollIntoView({
        behavior,
        block: 'start',
        inline: 'nearest',
    })
}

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

        const frame = requestAnimationFrame(() => {

            if (hash) {
                let elementId = hash.slice(1)

                try {
                    elementId =
                        decodeURIComponent(elementId)
                } catch {
                    // Keep the original anchor
                }

                const element =
                    document.getElementById(elementId)

                if (element) {
                    scrollToAnchor(
                        element,
                        elementId,
                        reducedMotion
                    )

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
