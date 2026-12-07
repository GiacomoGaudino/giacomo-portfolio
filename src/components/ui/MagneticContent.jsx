
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export default function MagneticContent({
    children,
    strength = 0.18,
    enabled = true,
}) {
    const wrapperRef = useRef(null)
    const contentRef = useRef(null)

    useGSAP(() => {
        if (!enabled) return

        const media = gsap.matchMedia()

        media.add(
            '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
            () => {
                const wrapper = wrapperRef.current
                const content = contentRef.current

                const xTo = gsap.quickTo(content, 'x', {
                    duration: 0.4,
                    ease: 'power3.out',
                })

                const yTo = gsap.quickTo(content, 'y', {
                    duration: 0.4,
                    ease: 'power3.out',
                })

                function handleMove(event) {
                    const bounds =
                        wrapper.getBoundingClientRect()

                    const x =
                        event.clientX -
                        bounds.left -
                        bounds.width / 2

                    const y =
                        event.clientY -
                        bounds.top -
                        bounds.height / 2

                    xTo(x * strength)
                    yTo(y * strength)
                }

                function reset() {
                    xTo(0)
                    yTo(0)
                }

                wrapper.addEventListener(
                    'pointermove',
                    handleMove
                )

                wrapper.addEventListener(
                    'pointerleave',
                    reset
                )

                return () => {
                    wrapper.removeEventListener(
                        'pointermove',
                        handleMove
                    )

                    wrapper.removeEventListener(
                        'pointerleave',
                        reset
                    )

                    xTo.tween.kill()
                    yTo.tween.kill()

                    gsap.set(content, {
                        clearProps: 'transform',
                    })
                }
            }
        )

        return () => media.revert()
    }, {
        scope: wrapperRef,
        dependencies: [strength, enabled],
        revertOnUpdate: true,
    })

    return (
        <span
            ref={wrapperRef}
            className="inline-flex items-center"
        >
            <span
                ref={contentRef}
                className="
          inline-flex items-center
          justify-center gap-2
        "
            >
                {children}
            </span>
        </span>
    )
}
