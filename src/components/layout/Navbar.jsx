
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageToggle from '../ui/LanguageToggle'

gsap.registerPlugin(useGSAP)

const navigation = [
    { key: 'work', href: '/#work' },
    { key: 'about', href: '/#about' },
    { key: 'services', href: '/#services' },
    { key: 'process', href: '/#process' },
]

export default function Navbar() {
    const { t } = useTranslation()
    const location = useLocation()

    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const menuRef = useRef(null)
    const menuButtonRef = useRef(null)

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 20)
        }

        handleScroll()

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        })

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    useEffect(() => {
        setMenuOpen(false)
    }, [location.pathname, location.hash])

    useEffect(() => {
        if (!menuOpen) return

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [menuOpen])

    useGSAP(() => {
        if (!menuOpen || !menuRef.current) return

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) return

        gsap.from('.mobile-menu-item', {
            opacity: 0,
            y: 20,
            duration: 0.4,
            stagger: 0.07,
            ease: 'power3.out',
        })
    }, {
        scope: menuRef,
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
          mx-auto flex h-20 max-w-[1440px]
          items-center justify-between
          gap-4 px-6 md:px-12
        "
            >
                {/* Temporary brand */}

                <Link
                    to="/"
                    className="
            font-display text-2xl
            font-bold tracking-tighter
          "
                >
                    giacomo<span className="text-accent-text">.</span>
                </Link>

                {/* Desktop navigation */}

                <div className="hidden items-center gap-8 lg:flex">
                    {navigation.map(({ key, href }) => (
                        <Link
                            key={key}
                            to={href}
                            className="
                text-sm font-medium text-muted
                transition-colors hover:text-foreground
              "
                        >
                            {t(`nav.${key}`)}
                        </Link>
                    ))}
                </div>

                {/* Controls */}

                <div className="flex items-center gap-2 md:gap-4">
                    <LanguageToggle />
                    <ThemeToggle />

                    <Button
                        href="/#contact"
                        icon
                        className="hidden lg:inline-flex"
                    >
                        {t('nav.cta')}
                    </Button>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={t(
                            menuOpen ? 'nav.closeMenu' : 'nav.openMenu'
                        )}
                        className="
              flex h-10 w-10 items-center
              justify-center lg:hidden
            "
                    >
                        {menuOpen
                            ? <X size={24} aria-hidden="true" />
                            : <Menu size={24} aria-hidden="true" />
                        }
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
            border-b border-border bg-background
            px-6 py-6 shadow-xl lg:hidden
          "
                >
                    {[
                        ...navigation,
                        { key: 'contact', href: '/#contact' },
                    ].map(({ key, href }, index) => (
                        <Link
                            key={key}
                            to={href}
                            onClick={() => setMenuOpen(false)}
                            className="
                mobile-menu-item
                flex items-center justify-between
                border-b border-border py-5
                font-display text-2xl font-medium
                hover:text-accent-text
              "
                        >
                            <span className="flex items-center gap-4">
                                <span className="font-mono text-xs text-muted">
                                    0{index + 1}
                                </span>

                                {t(`nav.${key}`)}
                            </span>

                            <ArrowUpRight size={20} aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            )}
        </header>
    )
}
