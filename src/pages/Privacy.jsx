
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

import Button from '../components/ui/Button'

import { site } from '../config/site'

const legalConfig = {
    controller: 'Giacomo Gaudino',

    email: site.email,

    address: '',

    hostingProvider: '',

    hostingLocation: '',

    lastUpdated: '',

    retentionPeriod: '',

    transferSafeguards: '',

    reviewed: false,
}

const translations = {
    it: {
        label: 'Informazioni legali',

        title: 'Privacy &',

        accent: 'Cookie Policy.',

        description:
            'Informazioni sul trattamento dei dati personali e sulle tecnologie utilizzate da questo sito web.',

        updated: 'Ultimo aggiornamento',

        pending:
            'Informativa provvisoria in fase di completamento. Non destinata alla pubblicazione definitiva.',

        sections: [
            {
                title: 'Titolare del trattamento',

                paragraphs: [
                    'Il titolare del trattamento dei dati personali è Giacomo Gaudino.',
                    'Per informazioni sul trattamento dei dati personali e per esercitare i propri diritti è possibile contattare il titolare attraverso i recapiti indicati in questa pagina.',
                ],
            },

            {
                title: 'Tipologie di dati trattati',

                paragraphs: [
                    'Durante la navigazione e l’utilizzo dei servizi del sito possono essere trattate le seguenti categorie di dati:',
                ],

                list: [
                    'Nome e cognome.',
                    'Indirizzo email.',
                    'Informazioni relative al progetto richiesto e al budget indicativo.',
                    'Contenuto delle comunicazioni inviate volontariamente.',
                    'Eventuali dati tecnici di navigazione, quali indirizzo IP, browser, dispositivo e registri di accesso.',
                ],
            },

            {
                title: 'Finalità e basi giuridiche',

                paragraphs: [
                    'I dati personali possono essere trattati per rispondere alle richieste di informazioni, predisporre preventivi e gestire eventuali rapporti professionali.',
                    'Per le richieste finalizzate all’avvio di un rapporto contrattuale, la base giuridica è l’articolo 6, paragrafo 1, lettera b), del GDPR.',
                    'La gestione delle comunicazioni generiche e la sicurezza del sito possono fondarsi sul legittimo interesse del titolare, ai sensi dell’articolo 6, paragrafo 1, lettera f), nel rispetto dei diritti dell’interessato.',
                    'Ove necessario, il trattamento può essere effettuato per adempiere agli obblighi di legge, ai sensi dell’articolo 6, paragrafo 1, lettera c).',
                ],
            },

            {
                title: 'Modulo di contatto',

                paragraphs: [
                    'Il sito utilizza Formspree per la trasmissione delle richieste inviate attraverso il modulo di contatto.',
                    'I dati inseriti nel modulo vengono trasmessi al servizio per consentire la ricezione e la gestione delle comunicazioni.',
                    'Il conferimento dei dati è volontario. La mancata compilazione dei campi obbligatori può impedire l’invio della richiesta.',
                    'Si invita a non inserire informazioni sensibili o dati personali di terzi non necessari alla richiesta.',
                ],

                links: [
                    {
                        label: 'Privacy Policy di Formspree',
                        href: 'https://formspree.io/legal/privacy-policy/',
                    },
                ],
            },

            {
                title: 'Servizi e collegamenti esterni',

                paragraphs: [
                    'Il sito può contenere collegamenti a servizi esterni, tra cui WhatsApp, LinkedIn e GitHub.',
                    'Quando l’utente accede a tali servizi, il trattamento dei dati effettuato dalle rispettive piattaforme è disciplinato dalle loro informative sulla privacy.',
                    'Le comunicazioni inviate direttamente tramite email o WhatsApp possono essere utilizzate dal titolare per gestire le richieste ricevute.',
                ],
            },

            {
                title: 'Destinatari dei dati',

                paragraphs: [
                    'I dati possono essere trattati dal titolare e dai fornitori di servizi necessari alla gestione del sito, delle comunicazioni e dell’infrastruttura tecnologica.',
                    'I fornitori che trattano dati personali per conto del titolare devono essere disciplinati, ove applicabile, da accordi conformi all’articolo 28 del GDPR.',
                    'I dati possono inoltre essere comunicati alle autorità competenti quando richiesto dalla legge.',
                ],
            },

            {
                title: 'Trasferimento internazionale dei dati',

                paragraphs: [
                    'L’utilizzo di fornitori tecnologici internazionali può comportare il trasferimento di dati personali verso Paesi esterni allo Spazio Economico Europeo.',
                    'Tali trasferimenti devono avvenire nel rispetto delle condizioni e delle garanzie previste dal Capo V del GDPR.',
                ],
            },

            {
                title: 'Conservazione dei dati',

                paragraphs: [
                    'I dati personali devono essere conservati per il tempo necessario al perseguimento delle finalità per cui sono stati raccolti, nel rispetto degli eventuali obblighi legali applicabili.',
                    'Le informazioni relative alle richieste di contatto devono essere cancellate o anonimizzate quando non risultano più necessarie, salvo eventuali esigenze di tutela dei diritti o obblighi di legge.',
                ],
            },

            {
                title: 'Cookie e LocalStorage',

                paragraphs: [
                    'Il sito utilizza il LocalStorage del browser per memorizzare alcune preferenze funzionali dell’utente.',
                    'Le preferenze riguardano il tema grafico e la lingua selezionata.',
                    'Queste informazioni sono destinate alla personalizzazione tecnica dell’interfaccia e non alla profilazione pubblicitaria.',
                    'L’utente può eliminare le preferenze memorizzate attraverso le impostazioni del proprio browser.',
                ],

                storage: true,
            },

            {
                title: 'Diritti dell’interessato',

                paragraphs: [
                    'Nel rispetto delle condizioni previste dagli articoli 15-22 del GDPR, l’interessato può esercitare i seguenti diritti:',
                ],

                list: [
                    'Accesso ai propri dati personali.',
                    'Rettifica dei dati inesatti.',
                    'Cancellazione dei dati.',
                    'Limitazione del trattamento.',
                    'Portabilità dei dati, ove applicabile.',
                    'Opposizione al trattamento.',
                    'Revoca del consenso, quando il trattamento si basa sul consenso.',
                ],

                closing:
                    'L’interessato può inoltre presentare un reclamo all’autorità di controllo competente.',
            },

            {
                title: 'Autorità di controllo',

                paragraphs: [
                    'In Italia, l’autorità di controllo competente è il Garante per la protezione dei dati personali.',
                ],

                links: [
                    {
                        label: 'Garante per la protezione dei dati personali',
                        href: 'https://www.garanteprivacy.it/',
                    },
                ],
            },

            {
                title: 'Modifiche all’informativa',

                paragraphs: [
                    'La presente informativa può essere aggiornata in caso di modifiche alle funzionalità del sito, ai servizi utilizzati o alla normativa applicabile.',
                    'La versione aggiornata sarà resa disponibile su questa pagina.',
                ],
            },
        ],
    },

    en: {
        label: 'Legal information',

        title: 'Privacy &',

        accent: 'Cookie Policy.',

        description:
            'Information about personal data processing and the technologies used by this website.',

        updated: 'Last updated',

        pending:
            'Provisional privacy notice pending completion. Not intended for final publication.',

        sections: [
            {
                title: 'Data controller',

                paragraphs: [
                    'The controller responsible for processing personal data is Giacomo Gaudino.',
                    'For information concerning personal data processing or to exercise your rights, please contact the controller using the contact details provided on this page.',
                ],
            },

            {
                title: 'Categories of personal data',

                paragraphs: [
                    'The following categories of data may be processed when browsing or using the website:',
                ],

                list: [
                    'Full name.',
                    'Email address.',
                    'Project information and estimated budget.',
                    'Content of voluntarily submitted communications.',
                    'Technical browsing information, such as IP address, browser, device and access logs.',
                ],
            },

            {
                title: 'Purposes and legal bases',

                paragraphs: [
                    'Personal data may be processed to respond to enquiries, prepare quotations and manage professional relationships.',
                    'Where enquiries concern prospective contractual relationships, the legal basis is Article 6(1)(b) of the GDPR.',
                    'General communications and website security may be based on the controller’s legitimate interests under Article 6(1)(f), subject to the rights of the data subject.',
                    'Where necessary, personal data may be processed to comply with legal obligations under Article 6(1)(c).',
                ],
            },

            {
                title: 'Contact form',

                paragraphs: [
                    'This website uses Formspree to transmit enquiries submitted through the contact form.',
                    'Information entered into the form is transferred to the service to enable the receipt and management of communications.',
                    'Providing personal data is voluntary. Failure to complete mandatory fields may prevent the submission of an enquiry.',
                    'Please do not submit sensitive information or unnecessary personal data relating to third parties.',
                ],

                links: [
                    {
                        label: 'Formspree Privacy Policy',
                        href: 'https://formspree.io/legal/privacy-policy/',
                    },
                ],
            },

            {
                title: 'External services and links',

                paragraphs: [
                    'This website may contain links to external services, including WhatsApp, LinkedIn and GitHub.',
                    'When users access these services, their personal data is subject to the respective platforms’ privacy policies.',
                    'Communications submitted directly by email or WhatsApp may be used by the controller to manage enquiries.',
                ],
            },

            {
                title: 'Data recipients',

                paragraphs: [
                    'Personal data may be processed by the controller and by service providers necessary for website operation, communications and technical infrastructure.',
                    'Where applicable, providers processing personal data on behalf of the controller must be governed by agreements compliant with Article 28 of the GDPR.',
                    'Personal data may also be disclosed to competent authorities where required by law.',
                ],
            },

            {
                title: 'International data transfers',

                paragraphs: [
                    'The use of international technology providers may involve transferring personal data outside the European Economic Area.',
                    'Such transfers must comply with the requirements and safeguards established under Chapter V of the GDPR.',
                ],
            },

            {
                title: 'Data retention',

                paragraphs: [
                    'Personal data must be retained for no longer than necessary to fulfil the purposes for which it was collected, subject to applicable legal obligations.',
                    'Contact enquiry information must be deleted or anonymised when no longer necessary, except where retention is required to protect legal rights or comply with legal obligations.',
                ],
            },

            {
                title: 'Cookies and LocalStorage',

                paragraphs: [
                    'This website uses browser LocalStorage to retain certain functional user preferences.',
                    'These preferences relate to the selected visual theme and language.',
                    'This information is intended for technical interface customisation rather than advertising profiling.',
                    'Users may remove stored preferences through their browser settings.',
                ],

                storage: true,
            },

            {
                title: 'Data subject rights',

                paragraphs: [
                    'Subject to the conditions established under Articles 15-22 of the GDPR, individuals may exercise the following rights:',
                ],

                list: [
                    'Access to personal data.',
                    'Rectification of inaccurate data.',
                    'Erasure of personal data.',
                    'Restriction of processing.',
                    'Data portability, where applicable.',
                    'Objection to processing.',
                    'Withdrawal of consent, where processing is based on consent.',
                ],

                closing:
                    'Individuals also have the right to lodge a complaint with the competent supervisory authority.',
            },

            {
                title: 'Supervisory authority',

                paragraphs: [
                    'In Italy, the relevant supervisory authority is the Italian Data Protection Authority.',
                ],

                links: [
                    {
                        label: 'Italian Data Protection Authority',
                        href: 'https://www.garanteprivacy.it/',
                    },
                ],
            },

            {
                title: 'Changes to this policy',

                paragraphs: [
                    'This policy may be updated following changes to website functionality, third-party services or applicable legislation.',
                    'The updated version will be made available on this page.',
                ],
            },
        ],
    },
}

function StorageTable({ isEnglish }) {
    const items = [
        {
            key: 'theme',

            purpose: isEnglish
                ? 'Visual theme preference'
                : 'Preferenza del tema grafico',
        },

        {
            key: 'language',

            purpose: isEnglish
                ? 'Language preference'
                : 'Preferenza linguistica',
        },
    ]

    return (
        <div className="
            mt-6 overflow-x-auto
            rounded-lg border border-border
        ">
            <table className="
                w-full text-left text-sm
            ">
                <thead className="bg-surface">
                    <tr>
                        <th className="p-3">
                            Key
                        </th>

                        <th className="p-3">
                            {isEnglish
                                ? 'Purpose'
                                : 'Finalità'}
                        </th>

                        <th className="p-3">
                            {isEnglish
                                ? 'Duration'
                                : 'Durata'}
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {items.map(item => (
                        <tr
                            key={item.key}
                            className="
                                border-t border-border
                            "
                        >
                            <td className="
                                p-3 font-mono
                                text-accent-text
                            ">
                                {item.key}
                            </td>

                            <td className="p-3">
                                {item.purpose}
                            </td>

                            <td className="p-3">
                                {isEnglish
                                    ? 'Until removed or cleared'
                                    : 'Fino alla cancellazione'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default function Privacy() {
    const { t, i18n } = useTranslation()

    const isEnglish =
        i18n.resolvedLanguage === 'en'

    const copy =
        translations[isEnglish ? 'en' : 'it']

    return (
        <article className="
            mx-auto max-w-5xl
            px-5 py-12
            sm:px-6 sm:py-16
            md:px-12 md:py-20
        ">

            <Button
                href="/"
                variant="secondary"
            >
                <ArrowLeft
                    size={18}
                    aria-hidden="true"
                />

                {t('common.backHome')}
            </Button>

            {/* Page heading */}

            <header className="
                mt-12 border-b
                border-border pb-10
            ">
                <p className="
                    font-mono text-xs
                    uppercase tracking-widest
                    text-accent-text
                ">
                    Legal / 01 — {copy.label}
                </p>

                <h1 className="
                    mt-5 font-display
                    text-[clamp(2.75rem,7vw,5.5rem)]
                    font-bold leading-none
                    tracking-tighter
                ">
                    {copy.title}

                    <span className="
                        block text-accent-text
                    ">
                        {copy.accent}
                    </span>
                </h1>

                <p className="
                    mt-6 max-w-2xl
                    leading-relaxed text-muted
                ">
                    {copy.description}
                </p>

                {legalConfig.lastUpdated && (
                    <p className="
                        mt-5 font-mono
                        text-xs text-muted
                    ">
                        {copy.updated}:
                        {' '}
                        {legalConfig.lastUpdated}
                    </p>
                )}
            </header>

            {/* Provisional notice */}

            {!legalConfig.reviewed && (
                <div className="
                    mt-8 rounded-lg
                    border border-sand
                    bg-surface p-5
                    text-sm leading-relaxed
                    text-sand-text
                ">
                    {copy.pending}
                </div>
            )}

            {/* Contents */}

            <nav
                aria-label={
                    isEnglish
                        ? 'Policy contents'
                        : 'Indice dell’informativa'
                }
                className="
                    mt-10 rounded-xl
                    border border-border
                    bg-surface p-6
                    md:p-8
                "
            >
                <h2 className="
                    font-mono text-xs
                    uppercase tracking-widest
                    text-accent-text
                ">
                    {isEnglish
                        ? 'Contents'
                        : 'Indice'}
                </h2>

                <ol className="
                    mt-6 grid gap-3
                    sm:grid-cols-2
                ">
                    {copy.sections.map(
                        (section, index) => (
                            <li key={index}>
                                <a
                                    href={`#legal-${index + 1}`}
                                    className="
                                        flex gap-3 text-sm
                                        text-muted
                                        transition-colors
                                        hover:text-foreground
                                    "
                                >
                                    <span className="
                                        font-mono
                                        text-accent-text
                                    ">
                                        {String(index + 1)
                                            .padStart(2, '0')}
                                    </span>

                                    {section.title}
                                </a>
                            </li>
                        )
                    )}
                </ol>
            </nav>

            {/* Legal sections */}

            <div className="mt-10">

                {copy.sections.map(
                    (section, index) => (
                        <section
                            key={index}
                            id={`legal-${index + 1}`}
                            className="
                                border-b border-border
                                py-8 md:py-10
                            "
                        >
                            <div className="
                                flex items-start gap-4
                            ">
                                <span className="
                                    mt-1 shrink-0
                                    font-mono text-xs
                                    text-accent-text
                                ">
                                    {String(index + 1)
                                        .padStart(2, '0')}
                                </span>

                                <h2 className="
                                    font-display
                                    text-2xl font-bold
                                    tracking-tight
                                    md:text-3xl
                                ">
                                    {section.title}
                                </h2>
                            </div>

                            <div className="
                                mt-5 space-y-4
                                leading-relaxed
                                text-muted
                                md:pl-9
                            ">
                                {section.paragraphs.map(
                                    (paragraph, paragraphIndex) => (
                                        <p key={paragraphIndex}>
                                            {paragraph}
                                        </p>
                                    )
                                )}

                                {index === 0 && (
                                    <div className="
                                        rounded-lg
                                        border border-border
                                        bg-surface p-5
                                    ">
                                        <p className="
                                            font-medium
                                            text-foreground
                                        ">
                                            {legalConfig.controller}
                                        </p>

                                        {legalConfig.address && (
                                            <p className="mt-2">
                                                {legalConfig.address}
                                            </p>
                                        )}

                                        {legalConfig.email && (
                                            <a
                                                href={`mailto:${legalConfig.email}`}
                                                className="
                                                    mt-2 inline-block
                                                    break-all
                                                    text-accent-text
                                                "
                                            >
                                                {legalConfig.email}
                                            </a>
                                        )}
                                    </div>
                                )}

                                {index === 5 &&
                                    legalConfig.hostingProvider && (
                                        <p>
                                            Hosting:
                                            {' '}
                                            {legalConfig.hostingProvider}
                                            {' '}
                                            {legalConfig.hostingLocation}
                                        </p>
                                    )}

                                {index === 6 &&
                                    legalConfig.transferSafeguards && (
                                        <p>
                                            {legalConfig.transferSafeguards}
                                        </p>
                                    )}

                                {index === 7 &&
                                    legalConfig.retentionPeriod && (
                                        <p>
                                            {legalConfig.retentionPeriod}
                                        </p>
                                    )}

                                {section.list && (
                                    <ul className="
                                        list-disc
                                        space-y-2 pl-5
                                    ">
                                        {section.list.map(item => (
                                            <li key={item}>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {section.closing && (
                                    <p>{section.closing}</p>
                                )}

                                {section.storage && (
                                    <StorageTable
                                        isEnglish={isEnglish}
                                    />
                                )}

                                {section.links && (
                                    <div className="
                                        flex flex-col
                                        items-start gap-3
                                        pt-2
                                    ">
                                        {section.links.map(link => (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="
                                                    inline-flex
                                                    items-center gap-2
                                                    text-sm
                                                    text-accent-text
                                                    hover:underline
                                                "
                                            >
                                                {link.label}

                                                <ArrowUpRight
                                                    size={15}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        ))}
                                    </div>
                                )}

                            </div>

                        </section>
                    )
                )}

            </div>

            {/* Bottom navigation */}

            <div className="mt-12">
                <Button
                    href="/"
                    variant="secondary"
                >
                    <ArrowLeft
                        size={18}
                        aria-hidden="true"
                    />

                    {t('common.backHome')}
                </Button>
            </div>

        </article>
    )
}
