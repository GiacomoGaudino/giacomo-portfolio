
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { useTheme } from '../../context/ThemeContext'

import {
    createParticles,
    getShapePosition,
    lerp,
    projectPoint,
} from '../../utils/particleGeometry'

const SHAPES = ['sphere', 'torus', 'wave']

export default function DigitalMatter() {
    const { theme } = useTheme()
    const { t } = useTranslation()

    const containerRef = useRef(null)
    const canvasRef = useRef(null)
    const timeRef = useRef(0)

    const [shape, setShape] = useState('sphere')

    const [paused, setPaused] = useState(() =>
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    )

    const settingsRef = useRef({
        theme,
        shape,
        paused,
    })

    useEffect(() => {
        settingsRef.current = {
            theme,
            shape,
            paused,
        }
    }, [theme, shape, paused])

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current
        const context = canvas.getContext('2d')

        if (!context) return

        let width = 0
        let height = 0
        let radius = 0

        let frameId = null
        let previousTime = null
        let isVisible = true

        let particles = []

        const pointer = { x: 0, y: 0 }
        const rotation = { x: 0.35, y: 0 }

        function resize() {
            width = container.clientWidth
            height = container.clientHeight

            if (!width || !height) return

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            )

            canvas.width = width * dpr
            canvas.height = height * dpr

            context.setTransform(dpr, 0, 0, dpr, 0, 0)

            radius = Math.min(width, height) * 0.4

            const count = width < 500 ? 550 : 1100

            if (particles.length !== count) {
                particles = createParticles(count)
            }
        }

        function handlePointerMove(event) {
            const bounds = container.getBoundingClientRect()

            if (!bounds.width || !bounds.height) return

            pointer.x =
                (event.clientX - bounds.left) / bounds.width - 0.5

            pointer.y =
                (event.clientY - bounds.top) / bounds.height - 0.5
        }

        function handlePointerLeave() {
            pointer.x = 0
            pointer.y = 0
        }

        function render(timestamp) {
            const {
                theme: currentTheme,
                shape: currentShape,
                paused: isPaused,
            } = settingsRef.current

            const delta = previousTime === null
                ? 0
                : Math.min(
                    (timestamp - previousTime) / 1000,
                    0.05
                )

            previousTime = timestamp

            if (isVisible && !document.hidden) {
                if (!isPaused) {
                    timeRef.current += delta

                    rotation.x = lerp(
                        rotation.x,
                        0.35 + pointer.y,
                        0.04
                    )

                    rotation.y = lerp(
                        rotation.y,
                        timeRef.current * 0.25 + pointer.x,
                        0.04
                    )
                }

                context.clearRect(0, 0, width, height)

                const centerX = width / 2
                const centerY = height / 2

                const color = currentTheme === 'dark'
                    ? '198, 248, 93'
                    : '68, 101, 0'

                const morphSpeed = isPaused
                    ? 1
                    : 1 - Math.exp(-3.5 * delta)

                for (const particle of particles) {
                    const target = getShapePosition(
                        particle,
                        currentShape,
                        timeRef.current
                    )

                    particle.x = lerp(
                        particle.x,
                        target.x,
                        morphSpeed
                    )

                    particle.y = lerp(
                        particle.y,
                        target.y,
                        morphSpeed
                    )

                    particle.z = lerp(
                        particle.z,
                        target.z,
                        morphSpeed
                    )

                    const projected = projectPoint(
                        particle,
                        rotation.x,
                        rotation.y
                    )

                    const x =
                        centerX + projected.x * radius * 1.5

                    const y =
                        centerY + projected.y * radius * 1.5

                    const opacity = Math.min(
                        1,
                        Math.max(
                            0.1,
                            0.15 + (projected.depth + 1) * 0.35
                        )
                    )

                    const size = 0.5 + projected.scale * 0.9

                    context.beginPath()

                    context.arc(
                        x,
                        y,
                        size,
                        0,
                        Math.PI * 2
                    )

                    context.fillStyle =
                        `rgba(${color}, ${opacity})`

                    context.fill()
                }
            }

            frameId = requestAnimationFrame(render)
        }

        const resizeObserver = new ResizeObserver(resize)

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting
                previousTime = null
            }
        )

        resizeObserver.observe(container)
        intersectionObserver.observe(container)

        container.addEventListener(
            'pointermove',
            handlePointerMove
        )

        container.addEventListener(
            'pointerleave',
            handlePointerLeave
        )

        const motionPreference = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        )

        function handleMotionPreference(event) {
            if (event.matches) {
                setPaused(true)
            }
        }

        motionPreference.addEventListener(
            'change',
            handleMotionPreference
        )

        resize()

        frameId = requestAnimationFrame(render)

        return () => {
            cancelAnimationFrame(frameId)

            resizeObserver.disconnect()
            intersectionObserver.disconnect()

            container.removeEventListener(
                'pointermove',
                handlePointerMove
            )

            container.removeEventListener(
                'pointerleave',
                handlePointerLeave
            )

            motionPreference.removeEventListener(
                'change',
                handleMotionPreference
            )
        }
    }, [])

    return (
        <div className="relative w-full">

            <div
                ref={containerRef}
                className="
          relative aspect-square
          w-full overflow-hidden
        "
            >
                <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                />
            </div>

            <div
                className="
          flex flex-wrap items-center
          justify-center gap-2
        "
            >
                {SHAPES.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setShape(item)}
                        aria-pressed={shape === item}
                        className={`
              rounded-md border px-3 py-2
              font-mono text-[10px] uppercase
              tracking-wider transition-colors
              ${shape === item
                                ? 'border-accent-text text-accent-text'
                                : 'border-border text-muted hover:text-foreground'
                            }
            `}
                    >
                        {t(`matter.${item}`)}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={() => setPaused(previous => !previous)}
                    aria-label={t(
                        paused ? 'matter.play' : 'matter.pause'
                    )}
                    title={t(
                        paused ? 'matter.play' : 'matter.pause'
                    )}
                    className="
            flex h-9 w-9 items-center
            justify-center rounded-md
            border border-border text-muted
            hover:text-accent-text
          "
                >
                    {paused
                        ? <Play size={14} aria-hidden="true" />
                        : <Pause size={14} aria-hidden="true" />
                    }
                </button>
            </div>

            <p
                className="
          mt-4 text-center font-mono
          text-[10px] uppercase
          tracking-widest text-muted
        "
            >
                {t('matter.caption')}
            </p>

        </div>
    )
}
