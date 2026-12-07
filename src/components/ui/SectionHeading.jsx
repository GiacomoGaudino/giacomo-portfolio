
function SectionGeometry({ number }) {

    let geometry

    switch (String(number)) {

        // Portfolio

        case '02':
            geometry = (
                <>
                    <rect
                        x="14" y="14"
                        width="92" height="24"
                        rx="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />

                    <rect
                        x="14" y="46"
                        width="42" height="60"
                        rx="4"
                        fill="currentColor"
                        opacity=".35"
                    />

                    <rect
                        x="64" y="46"
                        width="42" height="26"
                        rx="4"
                        fill="currentColor"
                        opacity=".7"
                    />

                    <rect
                        x="64" y="80"
                        width="42" height="26"
                        rx="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                </>
            )
            break

        // About

        case '03':
            geometry = (
                <>
                    {[0, 1, 2, 3].map(index => (
                        <rect
                            key={index}
                            x={20 + index * 9}
                            y={20 + index * 9}
                            width={80 - index * 18}
                            height={80 - index * 18}
                            rx="3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            transform={
                                `rotate(${index * 12} 60 60)`
                            }
                        />
                    ))}
                </>
            )
            break

        // Services

        case '04':
            geometry = (
                <>
                    {[0, 1, 2].map(index => (
                        <rect
                            key={index}
                            x={14 + index * 16}
                            y={14 + index * 16}
                            width="60"
                            height="60"
                            rx="6"
                            fill={
                                index === 2
                                    ? 'currentColor'
                                    : 'none'
                            }
                            fillOpacity=".45"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                    ))}
                </>
            )
            break

        // Process

        case '05':
            geometry = (
                <>
                    <path
                        d="
                            M14 100
                            V72 H44
                            V44 H74
                            V16 H106
                        "
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        fill="none"
                    />

                    {[
                        [14, 72],
                        [44, 44],
                        [74, 16],
                        [106, 16],
                    ].map(([x, y], index) => (
                        <circle
                            key={index}
                            cx={x}
                            cy={y}
                            r="5"
                            fill="currentColor"
                        />
                    ))}
                </>
            )
            break

        // FAQ

        case '06':
            geometry = (
                <>
                    {[18, 32, 46].map(radius => (
                        <circle
                            key={radius}
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                    ))}

                    <path
                        d="M60 7 V113 M7 60 H113"
                        stroke="currentColor"
                        strokeDasharray="3 5"
                        fill="none"
                    />
                </>
            )
            break

        // Contact

        case '07':
            geometry = (
                <>
                    <rect
                        x="14" y="14"
                        width="92" height="24"
                        rx="5"
                        fill="currentColor"
                        opacity=".5"
                    />

                    <rect
                        x="14" y="46"
                        width="28" height="36"
                        rx="5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />

                    <rect
                        x="56" y="54"
                        width="50" height="16"
                        rx="5"
                        fill="currentColor"
                    />

                    <rect
                        x="14" y="90"
                        width="92" height="16"
                        rx="5"
                        fill="currentColor"
                        opacity=".5"
                    />
                </>
            )
            break

        default:
            return null
    }

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 120 120"
            className="section-geometry"
            aria-hidden="true"
            focusable="false"
        >
            {geometry}
        </svg>
    )
}


export default function SectionHeading({
    number,
    label,
    title,
    accent,
    description,
}) {
    return (
        <header className="section-heading">

            {/* Decorative visual */}

            <SectionGeometry number={number} />

            {/* Heading content */}

            <div className="section-heading-content">

                <p className="
                    section-reveal
                    section-heading-label

                    font-mono text-xs
                    uppercase tracking-widest
                ">
                    {number} / {label}
                </p>

                <div className="
                    mt-4 flex flex-wrap
                    items-end justify-between
                    gap-4 md:gap-6
                ">

                    <h2 className="
                        section-reveal font-display

                        text-[clamp(2.25rem,5.5vw,5.5rem)]
                        font-bold leading-none

                        tracking-tighter
                        break-words
                    ">
                        {title}

                        {accent && (
                            <span className="
                                section-heading-accent
                                block
                            ">
                                {accent}
                            </span>
                        )}
                    </h2>

                    {description && (
                        <p className="
                            section-reveal max-w-sm
                            leading-relaxed text-muted
                        ">
                            {description}
                        </p>
                    )}

                </div>

            </div>

        </header>
    )
}
