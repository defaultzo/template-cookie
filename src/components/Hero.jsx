import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import { hero } from '../data/site.js';
import { splitEmphasis, whatsappLink } from '../lib/store.js';
import { EASE_OUT, SPRING_DRAG } from '../motion.js';

// Posições do palco (CSS .hero__item--a/b/c). As fotos vêm de hero.stage.
const slots = [
  { className: 'hero__item--a', rotate: -8 },
  { className: 'hero__item--b', rotate: 10 },
  { className: 'hero__item--c', rotate: -3 },
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT, delay } },
});

export default function Hero() {
  const stageRef = useRef(null);

  return (
    <section className="hero" id="topo">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.h1 className="hero__title" {...rise(0.08)}>
            {splitEmphasis(hero.title).map((part, i) => (part.em ? <em key={i}>{part.text}</em> : part.text))}
          </motion.h1>
          <motion.p className="hero__lead" {...rise(0.2)}>
            {hero.lead}
          </motion.p>
          <motion.div className="hero__ctas" {...rise(0.28)}>
            <a className="btn btn--primary" href="#produtos">
              <span>{hero.primaryCta}</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </motion.div>
        </div>

        {/* Fotos do palco: dá pra arrastar e eles voltam ao lugar. */}
        <div className="hero__stage" ref={stageRef}>
          <div className="hero__plate" aria-hidden="true" />
          {hero.stage.slice(0, slots.length).map((c, i) => (
            <motion.img
              key={c.src}
              src={c.src}
              alt={c.alt}
              className={`hero__item ${slots[i].className}`}
              draggable={false}
              drag
              dragConstraints={stageRef}
              dragElastic={0.2}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
              whileDrag={{ scale: 1.08, rotate: 0, zIndex: 5 }}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, scale: 0.8, rotate: slots[i].rotate - 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: slots[i].rotate,
                transition: { ...SPRING_DRAG, delay: 0.25 + i * 0.12 },
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
