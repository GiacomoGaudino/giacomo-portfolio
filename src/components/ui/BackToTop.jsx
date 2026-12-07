
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUp } from 'lucide-react'

const RADIUS = 25
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function BackToTop() {
    const { i18n } = useTranslation()

    const [visible, setVisible] = useState(false)
    const [progress, setProgress] = useState(0)

    const label = i18n.resolvedLanguage === 'it'
        ? 'Torna in alto'
        : 'Back to top'

    useEffect(() => {
        let frameId = null

        function updateScroll() {
            const scrollTop = window.scrollY

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight

            const scrollProgress =
                scrollHeight > 0
                    ? scrollTop / scrollHeight
                    : 0

            setVisible(scrollTop > 400)

            setProgress(
                Math.max(
                    0,
                    Math.min(1, scrollProgress)
                )
            )
        }

        function handleScroll() {
            if (frameId !== null) return

            frameId = requestAnimationFrame(() => {
                updateScroll()
                frameId = null
            })
        }

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        )

        window.addEventListener(
            'resize',
            handleScroll
        )

        const observer =
            new ResizeObserver(handleScroll)

        observer.observe(document.body)

        handleScroll()

        return () => {
            window.removeEventListener(
                'scroll',
                handleScroll
            )

            window.removeEventListener(
                'resize',
                handleScroll
            )

            observer.disconnect()

            if (frameId !== null) {
                cancelAnimationFrame(frameId)
            }
        }
    }, [])

    function scrollToTop() {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        window.scrollTo({
            top: 0,
            behavior: reducedMotion
                ? 'instant'
                : 'smooth',
        })
    }

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label={label}
            title={label}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            disabled={!visible}
            className={`
                floating-back-to-top
                fixed z-40
                flex items-center justify-center
                rounded-full
                border border-border
                bg-surface text-accent-text
                shadow-lg
                transition-all duration-300
                hover:border-accent-text
                motion-safe:hover:scale-105
                motion-reduce:transition-none

                ${visible
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }
            `}
        >
            {/* Scroll progress indicator */}

            <svg
                viewBox="0 0 56 56"
                className="
                    pointer-events-none
                    absolute inset-0
                    h-full w-full
                "
                aria-hidden="true"
            >
                <circle
                    cx="28"
                    cy="28"
                    r={RADIUS}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="1.5"
                />

                <circle
                    cx="28"
                    cy="28"
                    r={RADIUS}
                    fill="none"
                    stroke="var(--accent-text)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={
                        CIRCUMFERENCE * (1 - progress)
                    }
                    transform="rotate(-90 28 28)"
                />
            </svg>

            {/* Arrow icon */}

            <ArrowUp
                className="
                    relative z-10
                    h-5 w-5
                    md:h-6 md:w-6
                "
                strokeWidth={2}
                aria-hidden="true"
            />
        </button>
    )
}
