
export default function BrandLogo({
    className = '',
    size = 40,
}) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 128 128"
            width={size}
            height={size}
            className={`shrink-0 ${className}`}
            aria-hidden="true"
            focusable="false"
        >
            {/* Browser header */}

            <path
                d="
                    M5 24
                    C5 12 16 4 28 4
                    H100
                    C113 4 123 14 123 27
                    V37
                    Q123 42 119 37
                    Q114 27 100 27
                    H8
                    Q5 27 5 24Z
                "
                fill="var(--color-foreground)"
            />

            {/* Browser controls */}

            <g fill="var(--color-background)">
                <circle cx="23" cy="15.5" r="3.8" />
                <circle cx="36" cy="15.5" r="3.8" />
                <circle cx="49" cy="15.5" r="3.8" />
            </g>

            {/* Sidebar */}

            <rect
                x="5"
                y="32"
                width="33"
                height="63"
                rx="6"
                fill="var(--color-foreground)"
            />

            {/* Accent content block */}

            <rect
                x="62"
                y="53"
                width="61"
                height="20"
                rx="6"
                fill="#C6F85D"
            />

            {/* Bottom content block */}

            <path
                d="
                    M89 78
                    H117
                    Q123 78 123 84
                    V100
                    Q123 123 100 123
                    H28
                    Q8 123 5 103
                    Q4 100 8 100
                    H106
                    Q114 100 117 95
                    H89
                    Q83 95 83 89
                    V84
                    Q83 78 89 78Z
                "
                fill="var(--color-foreground)"
            />
        </svg>
    )
}
