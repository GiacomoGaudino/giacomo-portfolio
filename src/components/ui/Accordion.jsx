
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export default function Accordion({
    items,
    variant = 'default',
}) {
    const [activeId, setActiveId] = useState(null)
    const accordionId = useId()

    function toggleItem(id) {
        setActiveId(previous =>
            previous === id ? null : id
        )
    }

    return (
        <div className="border-t border-border">

            {items.map((item, index) => {
                const isOpen = activeId === item.id

                const buttonId =
                    `${accordionId}-${item.id}-button`

                const panelId =
                    `${accordionId}-${item.id}-panel`

                return (
                    <div
                        key={item.id}
                        className="border-b border-border"
                    >
                        <h3>
                            <button
                                id={buttonId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() =>
                                    toggleItem(item.id)
                                }
                                className="
                                    group relative flex
                                    w-full items-center
                                    gap-3 py-5 text-left
                                    sm:py-6
                                    md:gap-6 md:py-8
                                "
                            >
                                {variant === 'services' && (
                                    <span className="
                                        shrink-0 font-mono
                                        text-xs text-accent-text
                                    ">
                                        {String(index + 1)
                                            .padStart(2, '0')}
                                    </span>
                                )}

                                <span className="
                                    flex min-w-0 flex-1
                                    flex-col gap-1
                                    sm:flex-row
                                    sm:items-center
                                    sm:justify-between
                                    sm:gap-4
                                ">
                                    <span className={`
                                        min-w-0 font-display
                                        font-medium
                                        tracking-tight
                                        transition-colors
                                        group-hover:text-accent-text

                                        ${variant === 'services'
                                            ? 'text-xl md:text-3xl lg:text-4xl'
                                            : 'text-lg md:text-xl'
                                        }

                                        ${isOpen
                                            ? 'text-accent-text'
                                            : ''
                                        }
                                    `}>
                                        {item.title}
                                    </span>

                                    {item.price && (
                                        <span className="
                                            shrink-0 font-mono
                                            text-[10px]
                                            text-muted
                                            whitespace-nowrap
                                            sm:text-xs
                                            md:text-sm
                                        ">
                                            {item.price}
                                        </span>
                                    )}
                                </span>

                                <span className="
                                    flex h-9 w-9 shrink-0
                                    items-center justify-center
                                    rounded-full
                                    border border-border
                                    text-accent-text
                                    md:h-11 md:w-11
                                ">
                                    <Plus
                                        size={20}
                                        aria-hidden="true"
                                        className={`
                                            transition-transform
                                            duration-300

                                            ${isOpen
                                                ? 'rotate-45'
                                                : ''
                                            }
                                        `}
                                    />
                                </span>
                            </button>
                        </h3>

                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            inert={!isOpen}
                            className={`
                                grid
                                transition-[grid-template-rows,opacity]
                                duration-300 ease-in-out
                                motion-reduce:transition-none

                                ${isOpen
                                    ? 'grid-rows-[1fr] opacity-100'
                                    : 'grid-rows-[0fr] opacity-0'
                                }
                            `}
                        >
                            <div className="
                                min-h-0 overflow-hidden
                            ">
                                <div className="
                                    pb-8 leading-relaxed
                                    text-muted md:pl-10
                                ">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
