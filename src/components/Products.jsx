import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from '@phosphor-icons/react';
import { products, productsSection, site } from '../data/site.js';
import { asset, formatPrice } from '../lib/store.js';
import { SPRING_UI } from '../motion.js';

function Stepper({ product, qty, onChange }) {
  if (qty === 0) {
    return (
      <button type="button" className="btn btn--soft btn--sm" onClick={() => onChange(product.id, 1)}>
        <Plus size={16} weight="bold" aria-hidden="true" />
        <span>Adicionar</span>
      </button>
    );
  }

  return (
    <div className="stepper" role="group" aria-label={`Quantidade de ${product.name}`}>
      <button type="button" onClick={() => onChange(product.id, -1)} aria-label={`Remover um ${product.name}`}>
        <Minus size={16} weight="bold" aria-hidden="true" />
      </button>
      <span className="stepper__value" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={qty}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: SPRING_UI }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.12 } }}
          >
            {qty}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => onChange(product.id, 1)}
        disabled={qty >= site.maxPerItem}
        aria-label={`Mais um ${product.name}`}>
        <Plus size={16} weight="bold" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Products({ box, onChange }) {
  return (
    <section className="section" id="produtos" aria-labelledby="produtos-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <h2 id="produtos-title">{productsSection.title}</h2>
          <p>{productsSection.text}</p>
        </header>

        <div className="products">
          {products.map((f, i) => {
            const qty = box[f.id] ?? 0;
            return (
              <article
                key={f.id}
                className={`product${i === 0 ? ' product--featured' : ''}${qty > 0 ? ' is-selected' : ''}`}
                data-reveal
                style={{ '--i': i }}
              >
                <div className="product__media">
                  <img src={asset(f.image)} alt={f.name} loading="lazy" width="300" height="300" />
                </div>
                <div className="product__body">
                  <h3>{f.name}</h3>
                  <p>{f.description}</p>
                  <div className="product__foot">
                    <span className="product__price">{formatPrice(f.price)}</span>
                    <Stepper product={f} qty={qty} onChange={onChange} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
