import { useState } from 'react';
import { Plus } from '@phosphor-icons/react';
import { faq, faqSection } from '../data/site.js';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="duvidas" aria-labelledby="duvidas-title">
      <div className="container faq">
        <h2 id="duvidas-title" className="section__title" data-reveal>
          {faqSection.title}
        </h2>

        <div className="faq__list" data-reveal>
          {faq.map((item, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <Plus size={20} weight="bold" className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__panel" id={id} role="region" inert={!isOpen}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
