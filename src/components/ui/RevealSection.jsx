
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function RevealSection({
    id,
    children,
    className = '',
}) {
    const sectionRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                gsap.utils
                    .toArray('.section-reveal', sectionRef.current)
                    .forEach(element => {
                        gsap.from(element, {
                            opacity: 0,
                            y: 30,
                            duration: 0.8,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: element,
                                start: 'top 90%',
                                once: true,
                            },
                        })
                    })
            },
            sectionRef
        )

        return () => media.revert()
    }, {
        scope: sectionRef,
    })

    return (
        <section
            id={id}
            ref={sectionRef}
            className={`
        mx-auto max-w-[1440px]
        border-t border-border
        px-6 py-24 md:px-12 lg:py-32
        ${className}
      `}
        >
            {children}
        </section>
    )
}
