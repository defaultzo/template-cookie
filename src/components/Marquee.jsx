import { Sparkle } from '@phosphor-icons/react';
import { products, marqueeExtras } from '../data/site.js';

export default function Marquee() {
  const items = [...products.map((f) => f.name), ...marqueeExtras];
  // Lista duplicada para o loop não ter emenda; a cópia fica escondida do leitor de tela.
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span>{t}</span>
          <Sparkle size={22} weight="fill" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
