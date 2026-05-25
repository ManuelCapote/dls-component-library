import { useState, useId } from 'react'

export interface AccordionItem {
    id?: string
    title: string
    content: string
}

export interface AccordionProps {
    items: AccordionItem[]
    shouldAllowMultipleExpanded?: boolean
}

export function Accordion({ items, shouldAllowMultipleExpanded = true }: AccordionProps) {
     const [expandedPanels, setExpandedPanels] = useState<Set<number>>(new Set())
     const baseId = useId()

     const handleToggle = (index: number) => {
        setExpandedPanels((prev) => {
            const next = new Set(prev)

            if (next.has(index)) {
                next.delete(index)
            } else if (shouldAllowMultipleExpanded) {
                next.add(index)
            } else {
                return new Set([index])
            }

            return next
        })
     }

    return (
        <div>
            {
                items.map((item, index) => {
                    const headerId = `${baseId}-header-${index}`
                    const panelId = `${baseId}-panel-${index}`
                    const isExpanded = expandedPanels.has(index)

                    return (
                        <div key={item.id ?? index}>
                            <h3>
                                <button
                                    id={headerId}
                                    aria-expanded={isExpanded}
                                    aria-controls={panelId}
                                    onClick={() => handleToggle(index)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {item.title}
                                </button>
                            </h3>
                            <div id={panelId} role="region" aria-labelledby={headerId} hidden={!isExpanded}>
                                {isExpanded && item.content}
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}