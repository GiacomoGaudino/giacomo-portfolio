
export default function SectionHeading({
    number,
    label,
    title,
    accent,
    description,
}) {
    return (
        <header className="
            mb-10 sm:mb-12 lg:mb-20
        ">
            <p className="
                section-reveal font-mono text-xs
                uppercase tracking-widest
                text-accent-text
            ">
                {number} / {label}
            </p>

            <div className="
                mt-5 flex flex-wrap items-end
                justify-between gap-6
            ">
                <h2 className="
                    section-reveal font-display
                    text-[clamp(2.25rem,5.5vw,5.5rem)]
                    font-bold leading-none
                    tracking-tighter
                    break-words
                ">
                    {title}

                    {accent && (
                        <span className="
                            block text-accent-text
                        ">
                            {accent}
                        </span>
                    )}
                </h2>

                {description && (
                    <p className="
                        section-reveal max-w-sm
                        leading-relaxed text-muted
                    ">
                        {description}
                    </p>
                )}
            </div>
        </header>
    )
}
