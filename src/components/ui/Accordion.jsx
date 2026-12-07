
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export default function Accordion({
    items,
    variant = 'default',
}) {
    const [activeId, setActiveId] = useState(null)
    const accordionId = useId()

    const isServices = variant === 'services'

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
                                className={`
                                    group relative flex
                                    w-full items-center
                                    gap-3 text-left
                                    md:gap-6

                                    ${isServices
                                        ? 'py-5 sm:py-6 md:py-8'
                                        : 'py-3 sm:py-3.5 md:py-4'
                                    }
                                `}
                            >
                                {isServices && (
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

                                        ${isServices
                                            ? 'text-xl md:text-3xl lg:text-4xl'
                                            : 'text-lg md:text-xl'
                                        }

                                        ${isServices
                                            ? 'group-hover:text-accent-text'
                                            : 'group-hover:text-[var(--section-text,var(--accent-text))]'
                                        }

                                        ${isOpen
                                            ? isServices
                                                ? 'text-accent-text'
                                                : 'text-[var(--section-text,var(--accent-text))]'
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

                                <span className={`
                                    flex shrink-0
                                    items-center justify-center
                                    rounded-full
                                    border border-border

                                    ${isServices
                                        ? 'h-9 w-9 md:h-11 md:w-11 text-accent-text'
                                        : 'h-8 w-8 md:h-9 md:w-9 text-[var(--section-text,var(--accent-text))]'
                                    }
                                `}>
                                    <Plus
                                        size={isServices ? 20 : 18}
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
                                <div className={`
                                    leading-relaxed
                                    text-muted

                                    ${isServices
                                        ? 'pb-8 md:pl-10'
                                        : 'pb-5 md:pr-12'
                                    }
                                `}>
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
