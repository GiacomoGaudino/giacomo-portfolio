import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { useTheme } from '../../context/ThemeContext'

import {
    createParticles,
    getShapePosition,
    lerp,
    createRotationCache,
    projectPointCached,
} from '../../utils/particleGeometry'

const SHAPES = ['sphere', 'torus', 'wave']

const TWO_PI = Math.PI * 2

export default function DigitalMatter() {
    const { theme } = useTheme()
    const { t } = useTranslation()

    const containerRef = useRef(null)
    const canvasRef = useRef(null)
    const timeRef = useRef(0)

    const engineRef = useRef(null)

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

    // Canvas rendering engine

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current

        if (!container || !canvas) return

        const context = canvas.getContext('2d')

        if (!context) return

        let width = 0
        let height = 0
        let radius = 0

        let frameId = null
        let previousTime = null

        let isVisible = false
        let disposed = false

        let particles = []

        const pointer = {
            x: 0,
            y: 0,
        }

        const rotation = {
            x: 0.35,
            y: 0,
        }

        // Reusable geometry objects

        const target = {
            x: 0,
            y: 0,
            z: 0,
        }

        const projected = {
            x: 0,
            y: 0,
            depth: 0,
            scale: 0,
        }

        const rotationCache = {
            cosX: 0,
            sinX: 0,
            cosY: 0,
            sinY: 0,
        }

        // Rendering conditions

        function canDraw() {
            return (
                !disposed &&
                isVisible &&
                !document.hidden &&
                width > 0 &&
                height > 0
            )
        }

        function shouldAnimate() {
            return (
                canDraw() &&
                !settingsRef.current.paused
            )
        }

        // Draw a single frame

        function draw(delta = 0, staticFrame = false) {
            if (disposed || !width || !height) {
                return
            }

            const {
                theme: currentTheme,
                shape: currentShape,
            } = settingsRef.current

            if (!staticFrame) {
                timeRef.current += delta

                const rotationSpeed =
                    1 - Math.pow(
                        0.96,
                        delta * 60
                    )

                rotation.x = lerp(
                    rotation.x,
                    0.35 + pointer.y,
                    rotationSpeed
                )

                rotation.y = lerp(
                    rotation.y,
                    timeRef.current * 0.25 +
                    pointer.x,
                    rotationSpeed
                )
            }

            context.clearRect(
                0,
                0,
                width,
                height
            )

            const centerX = width / 2
            const centerY = height / 2

            const projectionRadius =
                radius * 1.5

            // Set the color once per frame

            context.fillStyle =
                currentTheme === 'dark'
                    ? '#C6F85D'
                    : '#446500'

            const morphSpeed = staticFrame
                ? 1
                : 1 - Math.exp(-3.5 * delta)

            // Calculate rotation values once per frame

            createRotationCache(
                rotation.x,
                rotation.y,
                rotationCache
            )

            const compact = window.innerWidth < 640

            for (const particle of particles) {

                getShapePosition(
                    particle,
                    currentShape,
                    timeRef.current,
                    target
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

                projectPointCached(
                    particle,
                    rotationCache,
                    projected
                )

                const x =
                    centerX +
                    projected.x * projectionRadius

                const y =
                    centerY +
                    projected.y * projectionRadius

                const opacity = Math.min(
                    1,
                    Math.max(
                        0.1,
                        (compact ? 0.24 : 0.15) +
                        (projected.depth + 1) * (compact ? 0.43 : 0.35)
                    )
                )

                const size =
                    (compact ? 0.65 : 0.5) + projected.scale * (compact ? 1.05 : 0.9)

                context.globalAlpha = opacity

                context.beginPath()

                context.arc(
                    x,
                    y,
                    size,
                    0,
                    TWO_PI
                )

                context.fill()
            }

            context.globalAlpha = 1
        }

        // Stop the rendering loop

        function stopLoop() {
            if (frameId !== null) {
                cancelAnimationFrame(frameId)

                frameId = null
            }

            previousTime = null
        }

        // Animation frame

        function render(timestamp) {
            frameId = null

            if (!shouldAnimate()) {
                previousTime = null
                return
            }

            const delta =
                previousTime === null
                    ? 0
                    : Math.min(
                        (timestamp - previousTime) / 1000,
                        0.05
                    )

            previousTime = timestamp

            draw(delta)

            if (shouldAnimate()) {
                frameId =
                    requestAnimationFrame(render)
            }
        }

        // Start the rendering loop

        function startLoop() {
            if (
                !shouldAnimate() ||
                frameId !== null
            ) {
                return
            }

            previousTime = null

            frameId =
                requestAnimationFrame(render)
        }

        // Synchronize rendering with current conditions

        function syncRendering() {
            if (!canDraw()) {
                stopLoop()
                return
            }

            if (settingsRef.current.paused) {
                stopLoop()

                // Draw only one static frame
                draw(0, true)

                return
            }

            startLoop()
        }

        // Canvas resizing

        function resize() {
            const nextWidth =
                container.clientWidth

            const nextHeight =
                container.clientHeight

            if (!nextWidth || !nextHeight) {
                width = 0
                height = 0

                stopLoop()
                return
            }

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            )

            const pixelWidth =
                Math.round(nextWidth * dpr)

            const pixelHeight =
                Math.round(nextHeight * dpr)

            const hasChanged =
                width !== nextWidth ||
                height !== nextHeight ||
                canvas.width !== pixelWidth ||
                canvas.height !== pixelHeight

            if (hasChanged) {
                width = nextWidth
                height = nextHeight

                canvas.width = pixelWidth
                canvas.height = pixelHeight

                context.setTransform(
                    dpr,
                    0,
                    0,
                    dpr,
                    0,
                    0
                )

                radius =
                    Math.min(width, height) * 0.4

                const count =
                    width < 500 ? 550 : 1100

                if (particles.length !== count) {
                    particles =
                        createParticles(count)
                }
            }

            syncRendering()
        }

        // Pointer interaction

        function handlePointerMove(event) {
            if (
                settingsRef.current.paused ||
                !isVisible
            ) {
                return
            }

            const bounds =
                container.getBoundingClientRect()

            if (
                !bounds.width ||
                !bounds.height
            ) {
                return
            }

            pointer.x =
                (event.clientX - bounds.left) /
                bounds.width -
                0.5

            pointer.y =
                (event.clientY - bounds.top) /
                bounds.height -
                0.5
        }

        function handlePointerLeave() {
            pointer.x = 0
            pointer.y = 0
        }

        // Observe canvas dimensions

        const resizeObserver =
            new ResizeObserver(resize)

        resizeObserver.observe(container)

        // Stop animation when canvas leaves viewport

        const intersectionObserver =
            new IntersectionObserver(
                ([entry]) => {
                    isVisible =
                        entry.isIntersecting

                    syncRendering()
                },
                {
                    threshold: 0,
                }
            )

        intersectionObserver.observe(container)

        // Stop animation in inactive browser tabs

        function handleVisibilityChange() {
            syncRendering()
        }

        document.addEventListener(
            'visibilitychange',
            handleVisibilityChange
        )

        // Pointer events

        container.addEventListener(
            'pointermove',
            handlePointerMove,
            { passive: true }
        )

        container.addEventListener(
            'pointerleave',
            handlePointerLeave
        )

        // Reduced motion preferences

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

        // Expose synchronization to React state

        engineRef.current = {
            sync: syncRendering,
        }

        resize()

        // Cleanup

        return () => {
            disposed = true

            stopLoop()

            resizeObserver.disconnect()
            intersectionObserver.disconnect()

            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange
            )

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

            engineRef.current = null
        }
    }, [])

    // Update rendering when React state changes

    useEffect(() => {
        settingsRef.current = {
            theme,
            shape,
            paused,
        }

        engineRef.current?.sync()

    }, [theme, shape, paused])

    return (
        <div className="relative w-full">

            {/* Particle canvas */}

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
                    className="
                        absolute inset-0
                        h-full w-full
                    "
                />
            </div>

            {/* Shape controls */}

            <div className="
                flex flex-wrap items-center
                justify-center gap-2
            ">
                {SHAPES.map(item => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setShape(item)}
                        aria-pressed={shape === item}
                        className={`
                            rounded-md border
                            px-3 py-2
                            font-mono text-[10px]
                            uppercase tracking-wider
                            transition-colors

                            ${shape === item
                                ? 'border-accent-text text-accent-text'
                                : 'border-border text-muted hover:text-foreground'
                            }
                        `}
                    >
                        {t(`matter.${item}`)}
                    </button>
                ))}

                {/* Play / Pause */}

                <button
                    type="button"
                    onClick={() =>
                        setPaused(previous => !previous)
                    }
                    aria-label={t(
                        paused
                            ? 'matter.play'
                            : 'matter.pause'
                    )}
                    title={t(
                        paused
                            ? 'matter.play'
                            : 'matter.pause'
                    )}
                    className="
                        flex h-9 w-9
                        items-center justify-center
                        rounded-md border
                        border-border text-muted
                        transition-colors
                        hover:text-accent-text
                    "
                >
                    {paused ? (
                        <Play
                            size={14}
                            aria-hidden="true"
                        />
                    ) : (
                        <Pause
                            size={14}
                            aria-hidden="true"
                        />
                    )}
                </button>
            </div>

            {/* Figure caption */}

            <p className="
                mt-4 text-center
                font-mono text-[10px]
                uppercase tracking-widest
                text-muted
            ">
                {t('matter.caption')}
            </p>

        </div>
    )
}
