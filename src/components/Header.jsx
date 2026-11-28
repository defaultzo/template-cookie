import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { nav, site } from '../data/site.js';
import { whatsappLink } from '../lib/store.js';
import { EASE_OUT } from '../motion.js';

// Header pílula: transparente no topo; ao rolar, encolhe e vira uma pílula de vidro.
// No celular, o hambúrguer abre um menu em tela cheia por trás da pílula.
const SCROLL_THRESHOLD = 40;
const DESKTOP = '(min-width: 1000px)';

const sheet = {
  closed: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.32, ease: EASE_OUT } },
  open: {
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.55, ease: EASE_OUT, staggerChildren: 0.05, delayChildren: 0.12 },
  },
};
const item = {
  closed: { opacity: 0, transform: 'translateY(16px)', transition: { duration: 0.12 } },
  open: { opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.5, ease: EASE_OUT } },
};

const num = (i) => String(i + 1).padStart(2, '0');

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
}

// Seção que cruza o meio da tela; vazio enquanto se está no hero.
function useActiveSection(items) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = items.map((n) => document.querySelector(n.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => window.scrollY < window.innerHeight * 0.4 && setActive('');
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [items]);
  return active;
}

export default function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(nav);
  const [open, setOpen] = useState(false);
  const firstLink = useRef(null);
  const close = () => setOpen(false);

  // Menu aberto: trava a rolagem, foca o primeiro link, fecha com Esc
  useEffect(() => {
    document.documentElement.classList.toggle('ph-locked', open);
    if (!open) return;
    firstLink.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Fecha o menu ao passar para o desktop
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <header className="ph" data-scrolled={scrolled} data-open={open}>
        <div className="ph__inner">
          <a href="#topo" className="ph__logo" aria-label={`${site.name}, voltar ao início`} onClick={close}>
            <img src={site.logo} alt="" width="40" height="40" className="ph__mark" />
            <span className="ph__text">
              <span className="ph__name">{site.name}</span>
              {site.city && <span className="ph__sub">{site.city}</span>}
            </span>
          </a>

          <nav className="ph__nav" aria-label="Principal">
            {nav.map((n, i) => (
              <a key={n.href} href={n.href} className="ph__link" aria-current={active === n.href ? 'true' : undefined}>
                <span className="ph__num">{num(i)}</span>
                {n.label}
                {active === n.href && (
                  <motion.span
                    layoutId="ph-active"
                    className="ph__active"
                    transition={{ type: 'spring', duration: 0.55, bounce: 0.18 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <a className="ph__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
            Pedir no WhatsApp
          </a>

          <button
            type="button"
            className="ph__burger"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="ph-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="ph-menu"
            id="ph-menu"
            className="ph-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            variants={sheet}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <nav aria-label="Menu mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  ref={i === 0 ? firstLink : undefined}
                  href={n.href}
                  className="ph-drawer__link"
                  aria-current={active === n.href ? 'true' : undefined}
                  variants={item}
                  onClick={close}
                >
                  <span className="ph-drawer__num">{num(i)}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              className="ph-drawer__cta"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              onClick={close}
            >
              <WhatsappLogo size={20} weight="bold" aria-hidden="true" />
              Pedir no WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
