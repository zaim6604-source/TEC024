import { useId, useRef, useState } from 'react'

function AccordionItem({ item, isOpen, onToggle }) {
  const contentRef = useRef(null)
  const id = useId()

  return (
    <div className="overflow-hidden rounded-2xl border border-accent/60 bg-white">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-header`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-bg focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-inset"
        >
          <span className="font-jakarta text-base font-bold text-primary md:text-lg">
            {item.q}
          </span>
          <i
            className={`fa-solid fa-chevron-down shrink-0 text-cta transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-header`}
        style={{ maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px' }}
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
      >
        <div ref={contentRef} className="px-6 pb-5 font-inter leading-relaxed text-ink/80">
          {item.a}
        </div>
      </div>
    </div>
  )
}

export default function Accordion({ items = [] }) {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  )
}
