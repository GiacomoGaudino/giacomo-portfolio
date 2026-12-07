
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AnimationRefresh() {
    const { pathname } = useLocation()
    const { i18n } = useTranslation()

    useEffect(() => {
        let timeoutId

        function scheduleRefresh() {
            clearTimeout(timeoutId)

            timeoutId = setTimeout(() => {
                ScrollTrigger.refresh()
            }, 350)
        }

        const observer =
            new ResizeObserver(scheduleRefresh)

        observer.observe(document.body)

        let cancelled = false

        document.fonts?.ready.then(() => {
            if (!cancelled) {
                scheduleRefresh()
            }
        })

        scheduleRefresh()

        return () => {
            cancelled = true
            observer.disconnect()
            clearTimeout(timeoutId)
        }
    }, [pathname, i18n.resolvedLanguage])

    return null
}
