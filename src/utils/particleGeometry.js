
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

export function createParticles(count) {
    return Array.from({ length: count }, (_, index) => {
        const z = 1 - (2 * (index + 0.5)) / count
        const radius = Math.sqrt(1 - z * z)
        const angle = index * GOLDEN_ANGLE

        const x = radius * Math.cos(angle)
        const y = radius * Math.sin(angle)

        return {
            index,
            angle,
            baseX: x,
            baseY: y,
            baseZ: z,
            x,
            y,
            z,
        }
    })
}

export function getShapePosition(particle, shape, time) {
    const {
        baseX,
        baseY,
        baseZ,
        angle,
    } = particle

    switch (shape) {
        case 'torus': {
            const majorRadius = 0.75
            const minorRadius = 0.32
            const u = angle
            const v = baseZ * Math.PI

            return {
                x: (majorRadius + minorRadius * Math.cos(v))
                    * Math.cos(u),

                y: (majorRadius + minorRadius * Math.cos(v))
                    * Math.sin(u),

                z: minorRadius * Math.sin(v),
            }
        }

        case 'wave':
            return {
                x: baseX * 1.3,
                y: Math.sin(baseX * 5 + time) * 0.35
                    + baseY * 0.5,
                z: baseZ * 0.6,
            }

        case 'sphere':
        default:
            return {
                x: baseX,
                y: baseY,
                z: baseZ,
            }
    }
}

export function lerp(start, end, amount) {
    return start + (end - start) * amount
}

export function projectPoint(
    particle,
    rotationX,
    rotationY
) {
    const cosX = Math.cos(rotationX)
    const sinX = Math.sin(rotationX)

    const cosY = Math.cos(rotationY)
    const sinY = Math.sin(rotationY)

    const x = particle.x * cosY
        - particle.z * sinY

    const z = particle.x * sinY
        + particle.z * cosY

    const y = particle.y * cosX - z * sinX

    const depth = particle.y * sinX + z * cosX

    const perspective = 1 / (1.6 - depth * 0.4)

    return {
        x: x * perspective,
        y: y * perspective,
        depth,
        scale: perspective,
    }
}
