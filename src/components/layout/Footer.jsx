
import Link from '../ui/LocalizedLink'
import { useTranslation } from 'react-i18next'

import {
    FaGithub,
    FaLinkedin,
    FaWhatsapp,
} from 'react-icons/fa'

import {
    Mail,
    ArrowUpRight,
} from 'lucide-react'

import BrandLogo from '../ui/BrandLogo'

import { site, getWhatsAppUrl } from '../../config/site'

const navigation = [
    { id: 'work', label: 'nav.work' },
    { id: 'about', label: 'nav.about' },
    { id: 'services', label: 'nav.services' },
    { id: 'process', label: 'nav.process' },
    { id: 'faq', label: 'faq.label' },
    { id: 'contact', label: 'nav.contact' },
]

export default function Footer() {
    const { t, i18n } = useTranslation()

    const homeLabel =
        i18n.resolvedLanguage === 'en'
            ? 'Giacomo - Go to homepage'
            : 'Giacomo - Vai alla homepage'

    const whatsappUrl = getWhatsAppUrl(
        t('contact.whatsappMessage')
    )

    const socialLinks = [
        {
            label: 'GitHub',
            href: site.github,
            Icon: FaGithub,
        },
        {
            label: 'LinkedIn',
            href: site.linkedin,
            Icon: FaLinkedin,
        },
        {
            label: 'Email',
            href: site.email ? `mailto:${site.email}` : null,
            Icon: Mail,
        },
        {
            label: 'WhatsApp',
            href: whatsappUrl,
            Icon: FaWhatsapp,
        },
    ].filter(item => item.href)

    return (
        <footer className="border-t border-border bg-surface">

            <div className="
                mx-auto max-w-[1440px]
                px-6 pb-24 pt-16 md:px-12
            ">

                <div className="
                    grid gap-12
                    md:grid-cols-2 lg:grid-cols-12
                ">

                    {/* Brand identity */}

                    <div className="lg:col-span-6">

                        <Link
                            to="/"
                            aria-label={homeLabel}
                            className="
                                group inline-flex
                                items-center
                                justify-center
                                rounded-md
                            "
                        >
                            <BrandLogo
                                size={64}
                                className="
                                    h-16 w-16
                                    transition-transform
                                    duration-300
                                    motion-safe:group-hover:scale-105
                                "
                            />
                        </Link>

                        <p className="mt-4 text-sm text-muted">
                            {t('footer.role')}
                        </p>

                        <p className="
                            mt-6 max-w-sm text-sm
                            leading-relaxed text-muted
                        ">
                            {t('footer.description')}
                        </p>

                    </div>

                    {/* Navigation */}

                    <div className="lg:col-span-3">

                        <h2 className="
                            font-mono text-xs uppercase
                            tracking-widest text-accent-text
                        ">
                            {t('footer.navigation')}
                        </h2>

                        <ul className="mt-6 space-y-3">
                            {navigation.map(item => (
                                <li key={item.id}>
                                    <Link
                                        to={`/#${item.id}`}
                                        className="
                                            text-sm text-muted
                                            transition-colors
                                            hover:text-accent-text
                                        "
                                    >
                                        {t(item.label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* Social links */}

                    <div className="lg:col-span-3">

                        <h2 className="
                            font-mono text-xs uppercase
                            tracking-widest text-accent-text
                        ">
                            {t('footer.connect')}
                        </h2>

                        <ul className="mt-6 space-y-4">
                            {socialLinks.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target={href.startsWith('mailto:')
                                            ? undefined
                                            : '_blank'
                                        }
                                        rel="noopener noreferrer"
                                        className="
                                            inline-flex items-center gap-3
                                            text-sm text-muted
                                            transition-colors
                                            hover:text-accent-text
                                        "
                                    >
                                        <Icon
                                            size={17}
                                            aria-hidden="true"
                                        />

                                        {label}

                                        <ArrowUpRight
                                            size={13}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>

                    </div>

                </div>

                {/* Copyright and privacy */}

                <div className="
                    mt-16 flex flex-wrap
                    items-center justify-between gap-5
                    border-t border-border pt-8
                ">

                    <p className="text-xs text-muted">
                        © {new Date().getFullYear()} {site.name}.
                        {' '}{t('footer.rights')}
                    </p>

                    <Link
                        to="/privacy"
                        className="
                            text-xs text-muted
                            hover:text-accent-text
                        "
                    >
                        {t('footer.privacy')}
                    </Link>

                </div>

                {/* Signature */}

                <p className="
                    mt-8 font-mono text-[10px]
                    uppercase tracking-widest
                    text-muted
                ">
                    {t('footer.signature')}
                </p>

            </div>

        </footer>
    )
}
