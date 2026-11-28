import { InstagramLogo } from '@phosphor-icons/react';
import { highlights, site } from '../data/site.js';
import { getIcon } from '../lib/icons.js';
import { asset, instagramUrl } from '../lib/store.js';

// O primeiro card usa a cor de destaque; o segundo, o fundo neutro.
export default function Highlights() {
  const { photo, cards, instagram } = highlights;

  return (
    <section className="section" aria-labelledby="destaques-title">
      <div className="container">
        <h2 id="destaques-title" className="section__title" data-reveal>
          {highlights.title}
        </h2>

        <div className="bento">
          <figure className="bento__cell bento__photo" data-reveal>
            <img src={asset(photo.src)} alt={photo.alt} loading="lazy" />
            <figcaption>
              <strong>{photo.title}</strong>
              <span>{photo.text}</span>
            </figcaption>
          </figure>

          {cards.slice(0, 2).map((card, i) => {
            const Icon = getIcon(card.icon);
            return (
              <div key={card.title} className={`bento__cell ${i === 0 ? 'bento__accent' : 'bento__plain'}`} data-reveal>
                <Icon size={34} weight="duotone" aria-hidden="true" />
                <strong>{card.title}</strong>
                <span>{card.text}</span>
              </div>
            );
          })}

          {instagramUrl && (
            <a className="bento__cell bento__insta" href={instagramUrl} target="_blank" rel="noopener noreferrer" data-reveal>
              <div className="bento__insta-pics" aria-hidden="true">
                {instagram.images.slice(0, 3).map((src) => (
                  <img key={src} src={asset(src)} alt="" loading="lazy" />
                ))}
              </div>
              <span className="bento__insta-label">
                <InstagramLogo size={22} weight="bold" aria-hidden="true" />@{site.instagram}
              </span>
              <span>{instagram.text}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
