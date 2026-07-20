import { useRef, useState } from 'react'

/**
 * Accessible tabs.
 * `tabs` = [{ label, content }]
 */
export default function Tabs({ tabs = [] }) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])

  const onKeyDown = (e) => {
    let next = active
    if (e.key === 'ArrowRight') next = (active + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (active - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Content tabs"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-2 rounded-2xl border border-accent/60 bg-white p-2"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            id={`tab-${i}`}
            aria-selected={active === i}
            aria-controls={`panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`flex-1 whitespace-nowrap rounded-xl px-5 py-3 font-jakarta text-sm font-semibold transition-all duration-300 md:text-base ${
              active === i
                ? 'bg-primary text-white shadow-sm'
                : 'text-ink/70 hover:bg-bg hover:text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`panel-${i}`}
          aria-labelledby={`tab-${i}`}
          hidden={active !== i}
          className="pt-8 animate-fade-up"
        >
          {active === i && tab.content}
        </div>
      ))}
    </div>
  )
}
