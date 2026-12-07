
import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function BackToTop() {
    const { t } = useTranslation()

    const [visible, setVisible] = useState(false)
    const [progress, setProgress] = useState(0)

    const radius = 26
    const circumference = 2 * Math.PI * radius

    useEffect(() => {
        let frame = null

        function updateScroll() {
            const scrollTop = window.scrollY

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight

            const percentage = scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0

            setVisible(scrollTop > 400)

            setProgress(
                Math.min(100, Math.max(0, percentage))
            )
        }

        function handleScroll() {
            if (frame !== null) return

            frame = requestAnimationFrame(() => {
                updateScroll()
                frame = null
            })
        }

        updateScroll()

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        })

        window.addEventListener('resize', handleScroll)

        const observer = new ResizeObserver(handleScroll)
        observer.observe(document.body)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)

            observer.disconnect()

            if (frame !== null) {
                cancelAnimationFrame(frame)
            }
        }
    }, [])

    function scrollToTop() {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'instant' : 'smooth',
        })
    }

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('common.backToTop')}
            title={t('common.backToTop')}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            className={`
        fixed bottom-6 right-6 z-40
        flex h-14 w-14 items-center justify-center
        rounded-full bg-surface
        text-accent-text shadow-lg
        transition-all duration-300
        hover:scale-110
        md:bottom-8 md:right-8
        ${visible
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }
      `}
        >
            <svg
                viewBox="0 0 56 56"
                className="absolute inset-0 h-full w-full -rotate-90"
                aria-hidden="true"
            >
                <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="2"
                />

                <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="var(--accent-text)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={
                        circumference * (1 - progress / 100)
                    }
                />
            </svg>

            <ArrowUp size={22} aria-hidden="true" />
        </button>
    )
}
