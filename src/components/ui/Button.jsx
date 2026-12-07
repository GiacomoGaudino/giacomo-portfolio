
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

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
    className = '',
    type = 'button',
    ...props
}) {
    const classes = `
    inline-flex items-center justify-center
    gap-2 rounded-md px-5 py-3
    text-sm font-semibold
    transition-all duration-300
    ${variants[variant]}
    ${className}
  `

    const content = (
        <>
            {children}
            {icon && <ArrowUpRight size={17} aria-hidden="true" />}
        </>
    )

    if (href?.startsWith('/')) {
        return (
            <Link to={href} className={classes} {...props}>
                {content}
            </Link>
        )
    }

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {content}
            </a>
        )
    }

    return (
        <button type={type} className={classes} {...props}>
            {content}
        </button>
    )
}
