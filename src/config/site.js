
export const site = {
    name: 'Giacomo',
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
    formEndpoint:
        import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
    github: 'https://github.com/GiacomoGaudino',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
}

export function getWhatsAppUrl(message = '') {
    if (!site.whatsapp) return null

    const number = site.whatsapp.replace(/\D/g, '')

    if (!number) return null

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
