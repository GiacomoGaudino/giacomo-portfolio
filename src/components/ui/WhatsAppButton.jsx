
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
  fixed bottom-24 right-6 z-40
  flex h-14 w-14 items-center
  justify-center rounded-full
  bg-[#25D366] text-white
  shadow-lg
  transition-all duration-300
  hover:scale-110
  hover:bg-[#20BA5A]
  motion-reduce:transition-none
  motion-reduce:hover:scale-100
  md:bottom-[104px] md:right-8
"
        >
            <FaWhatsapp
                size={28}
                aria-hidden="true"
            />
        </a>
    )
}
