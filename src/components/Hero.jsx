import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import { hero } from '../data/site.js';
import { asset, splitEmphasis, whatsappLink } from '../lib/store.js';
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

// Com mais fotos que posições, o palco vai trocando: a cada intervalo cada
// posição mostra a próxima foto da lista. Pausa fora da tela, com a aba
// escondida e enquanto a pessoa mexe nos cookies.
function useRotation(count, paused) {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    if (count <= slots.length || paused) return;
    const id = setInterval(() => {
      if (!document.hidden) setOffset((o) => (o + 1) % count);
    }, hero.interval ?? 3500);
    return () => clearInterval(id);
  }, [count, paused]);
  return offset;
}

export default function Hero() {
  const stageRef = useRef(null);
  // Mouse em cima e arrasto são separados: soltar um cookie com o mouse ainda
  // no palco não pode retomar a troca (o cookie ainda está voltando ao lugar).
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(null); // índice do slot arrastado
  const inView = useInView(stageRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  const offset = useRotation(hero.stage.length, hovering || dragging !== null || !inView);
  const rotated = useRef(false);
  if (offset !== 0) rotated.current = true;

  // Pré-carrega as fotos da rotação para a troca não piscar
  useEffect(() => {
    hero.stage.forEach(({ src }) => {
      const img = new Image();
      img.src = asset(src);
    });
  }, []);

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

        {/* Fotos do palco: vão trocando sozinhas, dá pra arrastar e elas voltam ao lugar. */}
        <div
          className="hero__stage"
          ref={stageRef}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHovering(false)}
        >
          <div className="hero__plate" aria-hidden="true" />
          {slots.slice(0, hero.stage.length).map((slot, i) => {
            const c = hero.stage[(offset + i) % hero.stage.length];
            // Primeira entrada: escalonada e mais longa. Trocas: cada prato 120ms depois do anterior.
            const delay = rotated.current ? i * 0.12 : 0.25 + i * 0.12;
            const spin = reduce ? 0 : 40;
            // Duas camadas: o wrapper cuida de entrar/sair/girar (com delay) e a
            // imagem cuida de arrastar/hover (sem delay). Assim, ao soltar ou tirar
            // o mouse, o cookie volta na hora, e não depois do delay da entrada.
            return (
              <AnimatePresence key={slot.className} initial={true}>
                <motion.div
                  key={c.src}
                  className={`hero__slot ${slot.className}`}
                  style={dragging === i ? { zIndex: 5 } : undefined}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.85, rotate: slot.rotate - spin }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: slot.rotate,
                    transition: { ...SPRING_DRAG, delay },
                  }}
                  exit={{
                    opacity: 0,
                    scale: reduce ? 1 : 0.85,
                    rotate: slot.rotate + spin,
                    pointerEvents: 'none',
                    transition: { duration: 0.3, ease: EASE_OUT, delay },
                  }}
                >
                  <motion.img
                    src={asset(c.src)}
                    alt={c.alt}
                    className="hero__item"
                    draggable={false}
                    drag
                    dragConstraints={stageRef}
                    dragElastic={0.2}
                    dragSnapToOrigin
                    dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                    onDragStart={() => setDragging(i)}
                    onDragEnd={() => setDragging(null)}
                    whileDrag={{ scale: 1.08, rotate: -slot.rotate }}
                    whileHover={{ scale: 1.03 }}
                    transition={SPRING_DRAG}
                  />
                </motion.div>
              </AnimatePresence>
            );
          })}
        </div>
      </div>
    </section>
  );
}
