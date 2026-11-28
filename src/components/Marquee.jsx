import { products, marquee } from '../data/site.js';
import { getIcon } from '../lib/icons.js';

export default function Marquee() {
  const Icon = getIcon(marquee.icon);
  const items = [...products.map((f) => f.name), ...marquee.extras];
  // Lista duplicada para o loop não ter emenda; a cópia fica escondida do leitor de tela.
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span>{t}</span>
          <Icon size={22} weight="fill" aria-hidden="true" />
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
