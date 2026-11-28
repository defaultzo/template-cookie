import { InstagramLogo, MapPin, WhatsappLogo } from '@phosphor-icons/react';
import { site } from '../data/site.js';
import { asset, instagramUrl, whatsappLink } from '../lib/store.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={asset(site.logo)} alt="" width="56" height="56" className="footer__logo" />
          <div>
            <strong>{site.name}</strong>
            <span>{site.tagline}</span>
          </div>
        </div>

        <ul className="footer__links">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={20} aria-hidden="true" /> WhatsApp
            </a>
          </li>
          {instagramUrl && (
            <li>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramLogo size={20} aria-hidden="true" /> @{site.instagram}
              </a>
            </li>
          )}
          {site.city && (
            <li>
              <span>
                <MapPin size={20} aria-hidden="true" /> {site.city}
              </span>
            </li>
          )}
        </ul>
      </div>
      <p className="container footer__copy">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
