import { useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { nav, site } from '../data/site.js';
import { whatsappLink } from '../lib/store.js';

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a className="brand" href="#topo" aria-label={`${site.name}, início`}>
          <img src={site.logo} alt="" width="40" height="40" className="brand__logo" />
          <span className="brand__name">{site.name}</span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--primary btn--sm" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
          <span>Pedir no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
