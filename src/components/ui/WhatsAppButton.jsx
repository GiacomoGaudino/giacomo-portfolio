
import { FaWhatsapp } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

import { getWhatsAppUrl } from '../../config/site'

export default function WhatsAppButton() {
    const { t } = useTranslation()

    const url = getWhatsAppUrl(
        t('contact.whatsappMessage')
    )

    if (!url) return null

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('contact.whatsappLabel')}
            title={t('contact.whatsappLabel')}
            className="
                floating-whatsapp
                fixed z-40
                flex items-center justify-center
                rounded-full
                bg-[#25D366] text-white
                shadow-lg
                transition-all duration-300
                hover:bg-[#20BA5A]
                motion-safe:hover:scale-110
                motion-reduce:transition-none
            "
        >
            <FaWhatsapp
                className="
                    h-6 w-6
                    md:h-7 md:w-7
                "
                aria-hidden="true"
            />
        </a>
    )
}
