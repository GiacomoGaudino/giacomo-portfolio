
import { useEffect, useState } from 'react'

const SECTION_IDS = [
    'hero',
    'work',
    'about',
    'services',
    'process',
    'faq',
    'contact',
]

export default function useActiveSection(enabled = true) {
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        if (!enabled) return

        let frameId = null

        function updateActiveSection() {
            const activationPoint = Math.min(
                220,
                window.innerHeight * 0.3
            )

            let current = ''

            for (const id of SECTION_IDS) {
                const section = document.getElementById(id)

                if (!section) continue

                const bounds =
                    section.getBoundingClientRect()

                if (bounds.top <= activationPoint) {
                    current = id
                }
            }

            const atBottom =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 10

            if (
                atBottom &&
                document.getElementById('contact')
            ) {
                current = 'contact'
            }

            setActiveSection(current)
        }

        function handleUpdate() {
            if (frameId !== null) return

            frameId = requestAnimationFrame(() => {
                updateActiveSection()
                frameId = null
            })
        }

        window.addEventListener(
            'scroll',
            handleUpdate,
            { passive: true }
        )

        window.addEventListener(
            'resize',
            handleUpdate
        )

        const observer =
            new ResizeObserver(handleUpdate)

        observer.observe(document.body)

        handleUpdate()

        return () => {
            window.removeEventListener(
                'scroll',
                handleUpdate
            )

            window.removeEventListener(
                'resize',
                handleUpdate
            )

            observer.disconnect()

            if (frameId !== null) {
                cancelAnimationFrame(frameId)
            }
        }
    }, [enabled])

    return enabled ? activeSection : ''
}
