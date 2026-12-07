
import { useRef } from 'react'
import { useLocation } from 'react-router'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

import {
    removeLanguagePrefix,
} from '../../utils/localizedPath'

gsap.registerPlugin(useGSAP)

export default function PageTransition({ children }) {
    const containerRef = useRef(null)

    const { pathname } = useLocation()

    const pagePath =
        removeLanguagePrefix(pathname)
            .replace(/\/+$/, '') || '/'

    const previousPathRef = useRef(pagePath)

    useGSAP(() => {
        const previousPath =
            previousPathRef.current

        previousPathRef.current = pagePath

        if (previousPath === pagePath) {
            return
        }

        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                gsap.fromTo(
                    containerRef.current,
                    {
                        opacity: 0.8,
                        y: 6,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.3,
                        ease: 'power2.out',
                        clearProps: 'transform,opacity',
                    }
                )
            }
        )

        return () => media.revert()

    }, {
        scope: containerRef,
        dependencies: [pagePath],
        revertOnUpdate: true,
    })

    return (
        <div ref={containerRef}>
            {children}
        </div>
    )
}
