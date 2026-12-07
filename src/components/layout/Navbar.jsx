import { removeLanguagePrefix } from '../../utils/localizedPath'

import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import Link from '../ui/LocalizedLink'
import { useTranslation } from 'react-i18next'
import { Menu, X, ArrowUpRight } from 'lucide-react'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageToggle from '../ui/LanguageToggle'
import BrandLogo from '../ui/BrandLogo'

import useActiveSection from '../../hooks/useActiveSection'

gsap.registerPlugin(useGSAP)

const navigation = [
    { key: 'work', href: '/#work' },
    { key: 'about', href: '/#about' },
    { key: 'services', href: '/#services' },
    { key: 'process', href: '/#process' },
]

export default function Navbar() {

    const { t, i18n } = useTranslation()
    const location = useLocation()

    const homeLabel =
        i18n.resolvedLanguage === 'en'
            ? 'Giacomo - Go to homepage'
            : 'Giacomo - Vai alla homepage'

    const activeSection = useActiveSection(
        removeLanguagePrefix(location.pathname) === '/'
    )

    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const menuRef = useRef(null)
    const menuButtonRef = useRef(null)

    // Sticky navbar

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 20)
        }

        handleScroll()

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        )

        return () => {
            window.removeEventListener(
                'scroll',
                handleScroll
            )
        }
    }, [])

    // Close menu after navigation

    useEffect(() => {
        setMenuOpen(false)
    }, [
        location.pathname,
        location.hash,
        location.key,
    ])

    // Close mobile menu on desktop resize

    useEffect(() => {
        const media = window.matchMedia(
            '(min-width: 1280px)'
        )

        function handleResize(event) {
            if (event.matches) {
                setMenuOpen(false)
            }
        }

        media.addEventListener(
            'change',
            handleResize
        )

        return () => {
            media.removeEventListener(
                'change',
                handleResize
            )
        }
    }, [])

    // Close mobile menu with Escape

    useEffect(() => {
        if (!menuOpen) return

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }

        window.addEventListener(
            'keydown',
            handleKeyDown
        )

        return () => {
            window.removeEventListener(
                'keydown',
                handleKeyDown
            )
        }
    }, [menuOpen])

    // Mobile menu animation

    useGSAP(() => {
        if (!menuOpen || !menuRef.current) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        if (reducedMotion) return

        gsap.from(
            menuRef.current.querySelectorAll(
                '.mobile-menu-item'
            ),
            {
                opacity: 0,
                y: 20,
                duration: 0.4,
                stagger: 0.07,
                ease: 'power3.out',
            }
        )
    }, {
        dependencies: [menuOpen],
        revertOnUpdate: true,
    })

    return (
        <header
            className={`
                sticky top-0 z-50
                transition-all duration-300

                ${scrolled
                    ? 'border-b border-border bg-background/90 backdrop-blur-xl'
                    : 'border-b border-transparent bg-background'
                }
            `}
        >
            <nav
                aria-label={t('nav.navigation')}
                className="
                    mx-auto flex h-20
                    max-w-[1440px]
                    items-center justify-between
                    gap-2 px-4
                    sm:gap-4 sm:px-6
                    md:px-12
                "
            >

                {/* Brand */}

                <Link
                    to="/"
                    aria-label={homeLabel}
                    className="
                        group inline-flex shrink-0
                        items-center justify-center
                        rounded-md p-1
                    "
                >
                    <BrandLogo
                        size={44}
                        className="
                            h-9 w-9
                            sm:h-11 sm:w-11
                            transition-transform
                            duration-300
                            motion-safe:group-hover:scale-105
                        "
                    />
                </Link>

                {/* Desktop navigation */}

                <div
                    className="
                        hidden items-center
                        gap-8 xl:flex
                    "
                >
                    {navigation.map(({ key, href }) => {
                        const sectionId =
                            href.split('#')[1]

                        const isActive =
                            activeSection === (
                                sectionId === 'contact-form'
                                    ? 'contact'
                                    : sectionId
                            )

                        return (
                            <Link
                                key={key}
                                to={href}
                                aria-current={
                                    isActive
                                        ? 'location'
                                        : undefined
                                }
                                className={`
                                    relative whitespace-nowrap
                                    py-2 text-sm font-medium
                                    transition-colors duration-300

                                    ${isActive
                                        ? 'text-accent-text'
                                        : 'text-muted hover:text-foreground'
                                    }
                                `}
                            >
                                {t(`nav.${key}`)}

                                <span
                                    aria-hidden="true"
                                    className={`
                                        absolute inset-x-0
                                        bottom-0 h-0.5
                                        origin-left rounded-full
                                        bg-accent-text
                                        transition-transform
                                        duration-300

                                        ${isActive
                                            ? 'scale-x-100'
                                            : 'scale-x-0'
                                        }
                                    `}
                                />
                            </Link>
                        )
                    })}
                </div>

                {/* Navigation controls */}

                <div
                    className="
                        flex shrink-0 items-center
                        gap-3 sm:gap-2 md:gap-4
                    "
                >
                    <LanguageToggle />

                    <ThemeToggle />

                    {/* Desktop CTA */}

                    <div className="hidden xl:block">
                    <Button
                        href="/#contact-form"
                        icon
                        magnetic
                        className="
                            whitespace-nowrap
                        "
                    >
                        {t('nav.cta')}
                    </Button>
                    </div>

                    {/* Mobile menu toggle */}

                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() =>
                            setMenuOpen(previous => !previous)
                        }
                        aria-expanded={menuOpen}
                        aria-controls={
                            menuOpen ? 'mobile-menu' : undefined
                        }
                        aria-label={t(
                            menuOpen
                                ? 'nav.closeMenu'
                                : 'nav.openMenu'
                        )}
                        className="
                            flex h-11 w-11 sm:h-10 sm:w-10
                            items-center justify-center
                            xl:hidden
                        "
                    >
                        {menuOpen ? (
                            <X
                                size={24}
                                aria-hidden="true"
                            />
                        ) : (
                            <Menu
                                size={24}
                                aria-hidden="true"
                            />
                        )}
                    </button>

                </div>

            </nav>

            {/* Mobile navigation */}

            {menuOpen && (
                <div
                    id="mobile-menu"
                    ref={menuRef}
                    className="
                        absolute inset-x-0 top-full
                        max-h-[calc(100dvh-80px)]
                        overflow-y-auto
                        border-b border-border
                        bg-background
                        px-5 py-6 shadow-xl
                        sm:px-6 xl:hidden
                    "
                >
                    {[
                        ...navigation,
                        {
                            key: 'contact',
                            href: '/#contact-form',
                        },
                    ].map(({ key, href }, index) => {

                        const sectionId =
                            href.split('#')[1]

                        const isActive =
                            activeSection === (
                                sectionId === 'contact-form'
                                    ? 'contact'
                                    : sectionId
                            )

                        return (
                            <Link
                                key={key}
                                to={href}
                                onClick={() =>
                                    setMenuOpen(false)
                                }
                                aria-current={
                                    isActive
                                        ? 'location'
                                        : undefined
                                }
                                className={`
                                    mobile-menu-item
                                    flex items-center
                                    justify-between gap-4
                                    border-b border-border
                                    py-5 font-display
                                    text-xl font-medium
                                    sm:text-2xl
                                    hover:text-accent-text

                                    ${isActive
                                        ? 'text-accent-text'
                                        : 'text-foreground'
                                    }
                                `}
                            >
                                <span
                                    className="
                                        flex items-center gap-4
                                    "
                                >
                                    <span
                                        className="
                                            font-mono text-xs
                                            text-muted
                                        "
                                    >
                                        {String(index + 1)
                                            .padStart(2, '0')}
                                    </span>

                                    {t(`nav.${key}`)}
                                </span>

                                <ArrowUpRight
                                    size={20}
                                    className="shrink-0"
                                    aria-hidden="true"
                                />
                            </Link>
                        )
                    })}
                </div>
            )}

        </header>
    )
}
