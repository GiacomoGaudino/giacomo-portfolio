import Link from '../ui/LocalizedLink'
import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { Mail, ArrowUpRight } from 'lucide-react'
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
    const homeLabel = i18n.resolvedLanguage === 'en'
        ? 'Giacomo - Go to homepage'
        : 'Giacomo - Vai alla homepage'
    const whatsappUrl = getWhatsAppUrl(t('contact.whatsappMessage'))
    const socialLinks = [
        { label: 'GitHub', href: site.github, Icon: FaGithub },
        { label: 'LinkedIn', href: site.linkedin, Icon: FaLinkedin },
        { label: 'Email', href: site.email ? `mailto:${site.email}` : null, Icon: Mail },
        { label: 'WhatsApp', href: whatsappUrl, Icon: FaWhatsapp },
    ].filter(item => item.href)

    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto max-w-[1440px] px-6 pb-28 pt-9 sm:pb-24 sm:pt-16 md:px-12">
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-1 sm:gap-12 md:grid-cols-2 lg:grid-cols-12">
                    <div className="col-span-2 min-w-0 sm:col-span-1 lg:col-span-6">
                        <Link to="/" aria-label={homeLabel} className="group inline-flex items-center justify-center rounded-md">
                            <BrandLogo size={64} className="h-14 w-14 transition-transform duration-300 sm:h-16 sm:w-16 motion-safe:group-hover:scale-105" />
                        </Link>
                        <p className="mt-4 text-sm text-muted">{t('footer.role')}</p>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted sm:mt-6">{t('footer.description')}</p>
                    </div>
                    <div className="min-w-0 lg:col-span-3">
                        <h2 className="font-mono text-xs uppercase tracking-widest text-accent-text">{t('footer.navigation')}</h2>
                        <ul className="mt-4 space-y-3 sm:mt-6">
                            {navigation.map(item => (
                                <li key={item.id}>
                                    <Link to={`/#${item.id}`} className="inline-block py-1 text-sm text-muted transition-colors hover:text-accent-text sm:py-0">{t(item.label)}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="min-w-0 lg:col-span-3">
                        <h2 className="font-mono text-xs uppercase tracking-widest text-accent-text">{t('footer.connect')}</h2>
                        <ul className="mt-4 space-y-4 sm:mt-6">
                            {socialLinks.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-text sm:gap-3">
                                        <Icon size={17} aria-hidden="true" className="shrink-0" />
                                        {label}
                                        <ArrowUpRight size={13} aria-hidden="true" className="shrink-0" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6 sm:mt-16 sm:pt-8">
                    <p className="text-xs text-muted">© {new Date().getFullYear()} {site.name}.{' '}{t('footer.rights')}</p>
                    <Link to="/privacy" className="text-xs text-muted hover:text-accent-text">{t('footer.privacy')}</Link>
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted sm:mt-8">{t('footer.signature')}</p>
            </div>
        </footer>
    )
}
