
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function ScrollManager() {
    const { pathname, hash, key } = useLocation()

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        const frame = requestAnimationFrame(() => {
            if (hash) {
                const element = document.getElementById(
                    hash.slice(1)
                )

                element?.scrollIntoView({
                    behavior: reducedMotion ? 'instant' : 'smooth',
                })

                return
            }

            window.scrollTo({
                top: 0,
                behavior: 'instant',
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [pathname, hash, key])

    return null
}
