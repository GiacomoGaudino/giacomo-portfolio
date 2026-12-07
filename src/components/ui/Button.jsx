
import { ArrowUpRight } from 'lucide-react'

import MagneticContent from './MagneticContent'
import LocalizedLink from './LocalizedLink'

const variants = {
    primary: `
        bg-accent text-accent-foreground
        hover:brightness-95
    `,

    secondary: `
        border border-border text-foreground
        hover:border-accent-text
    `,

    ghost: `
        text-foreground hover:bg-surface
    `,
}

export default function Button({
    children,
    variant = 'primary',
    href,
    icon = false,
    magnetic = false,
    className = '',
    type = 'button',
    ...props
}) {
    const classes = `
        interactive-button
        inline-flex items-center justify-center
        gap-2 rounded-md px-5 py-3
        text-sm font-semibold
        transition-colors duration-300

        ${variants[variant]}
        ${className}
    `

    const innerContent = (
        <>
            {children}

            {icon && (
                <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                />
            )}
        </>
    )

    const content = magnetic ? (
        <MagneticContent>
            {innerContent}
        </MagneticContent>
    ) : innerContent

    if (
        href?.startsWith('/') &&
        !href.startsWith('//')
    ) {
        return (
            <LocalizedLink
                to={href}
                className={classes}
                {...props}
            >
                {content}
            </LocalizedLink>
        )
    }

    if (href) {
        return (
            <a
                href={href}
                className={classes}
                {...props}
            >
                {content}
            </a>
        )
    }

    return (
        <button
            type={type}
            className={classes}
            {...props}
        >
            {content}
        </button>
    )
}
