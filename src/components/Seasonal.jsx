import { seasonal } from '../data/site.js';
import { getIcon } from '../lib/icons.js';
import { asset, whatsappLink } from '../lib/store.js';

export default function Seasonal() {
  const Icon = getIcon(seasonal.icon);
  return (
    <section className="section" aria-labelledby="sazonal-title">
      <div className="container">
        <div className="seasonal" data-reveal>
          <div className="seasonal__copy">
            <h2 id="sazonal-title">{seasonal.title}</h2>
            <p>{seasonal.text}</p>
            <a className="btn btn--primary" href={whatsappLink(seasonal.message)} target="_blank" rel="noopener noreferrer">
              <Icon size={18} weight="bold" aria-hidden="true" />
              <span>{seasonal.cta}</span>
            </a>
          </div>
          <div className="seasonal__pics" aria-hidden="true">
            {seasonal.images.slice(0, 3).map((src) => (
              <img key={src} src={asset(src)} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
