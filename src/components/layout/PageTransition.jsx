
import { useRef } from 'react'
import { useLocation } from 'react-router'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export default function PageTransition({ children }) {
    const containerRef = useRef(null)
    const { pathname } = useLocation()

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                gsap.fromTo(
                    containerRef.current,
                    {
                        opacity: 0.35,
                        y: 12,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.45,
                        ease: 'power2.out',
                        clearProps: 'transform,opacity',
                    }
                )
            }
        )

        return () => media.revert()
    }, {
        scope: containerRef,
        dependencies: [pathname],
        revertOnUpdate: true,
    })

    return (
        <div ref={containerRef}>
            {children}
        </div>
    )
}
