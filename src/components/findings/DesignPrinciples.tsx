import { useState } from 'react'
import { DESIGN_PRINCIPLES } from '../../data/findings'

export function DesignPrinciples() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="fd-principles" aria-labelledby="fd-principles-heading">
      <h3 className="fd-principles__title" id="fd-principles-heading">
        SIX DESIGN RULES FOR RESPONSIVE NPC SYSTEMS
      </h3>

      <ol className="fd-principles__list">
        {DESIGN_PRINCIPLES.map((principle, index) => {
          const open = openIndex === index
          const panelId = `fd-principle-panel-${index}`
          const buttonId = `fd-principle-btn-${index}`
          return (
            <li key={principle} className={`fd-principles__item${open ? ' is-open' : ''}`}>
              <button
                type="button"
                id={buttonId}
                className="fd-principles__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span className="fd-principles__index" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="fd-principles__text">{principle}</span>
                <span className="fd-principles__chevron" aria-hidden="true" />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="fd-principles__panel"
                hidden={!open}
              >
                <p>{principle}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
