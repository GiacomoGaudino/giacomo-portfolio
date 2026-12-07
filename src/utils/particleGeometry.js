
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

const TORUS_MAJOR_RADIUS = 0.75
const TORUS_MINOR_RADIUS = 0.32

export function createParticles(count) {
    return Array.from({ length: count }, (_, index) => {
        const z = 1 - (2 * (index + 0.5)) / count
        const radius = Math.sqrt(1 - z * z)
        const angle = index * GOLDEN_ANGLE

        const cosAngle = Math.cos(angle)
        const sinAngle = Math.sin(angle)

        const x = radius * cosAngle
        const y = radius * sinAngle

        // Precalculate torus geometry

        const v = z * Math.PI

        const torusRadius =
            TORUS_MAJOR_RADIUS +
            TORUS_MINOR_RADIUS * Math.cos(v)

        return {
            index,
            angle,

            baseX: x,
            baseY: y,
            baseZ: z,

            torusX: torusRadius * cosAngle,
            torusY: torusRadius * sinAngle,
            torusZ: TORUS_MINOR_RADIUS * Math.sin(v),

            waveX: x * 1.3,
            waveY: y * 0.5,
            waveZ: z * 0.6,
            wavePhase: x * 5,

            x,
            y,
            z,
        }
    })
}

export function getShapePosition(
    particle,
    shape,
    time,
    output = {}
) {
    switch (shape) {
        case 'torus': {
            output.x = particle.torusX
            output.y = particle.torusY
            output.z = particle.torusZ

            break
        }

        case 'wave': {
            output.x = particle.waveX

            output.y =
                Math.sin(particle.wavePhase + time) *
                0.35 +
                particle.waveY

            output.z = particle.waveZ

            break
        }

        case 'sphere':
        default: {
            output.x = particle.baseX
            output.y = particle.baseY
            output.z = particle.baseZ

            break
        }
    }

    return output
}

export function lerp(start, end, amount) {
    return start + (end - start) * amount
}

export function createRotationCache(
    rotationX,
    rotationY,
    output = {}
) {
    output.cosX = Math.cos(rotationX)
    output.sinX = Math.sin(rotationX)

    output.cosY = Math.cos(rotationY)
    output.sinY = Math.sin(rotationY)

    return output
}

export function projectPointCached(
    particle,
    rotation,
    output = {}
) {
    const {
        cosX,
        sinX,
        cosY,
        sinY,
    } = rotation

    const x =
        particle.x * cosY -
        particle.z * sinY

    const z =
        particle.x * sinY +
        particle.z * cosY

    const y =
        particle.y * cosX -
        z * sinX

    const depth =
        particle.y * sinX +
        z * cosX

    const perspective =
        1 / (1.6 - depth * 0.4)

    output.x = x * perspective
    output.y = y * perspective
    output.depth = depth
    output.scale = perspective

    return output
}

// Compatibility with the original geometry API

export function projectPoint(
    particle,
    rotationX,
    rotationY
) {
    const rotation = createRotationCache(
        rotationX,
        rotationY
    )

    return projectPointCached(
        particle,
        rotation
    )
}

