import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Trash, WhatsappLogo } from '@phosphor-icons/react';
import { buildOrderMessage, unitLabel, whatsappLink } from '../lib/store.js';
import { EASE_OUT, SPRING_MOVE, SPRING_UI } from '../motion.js';

const enter = {
  initial: { opacity: 0, y: 24, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1, transition: SPRING_MOVE },
  exit: { opacity: 0, y: 16, scale: 0.96, transition: { duration: 0.18, ease: EASE_OUT } },
};

// Barra flutuante: com o pedido vazio é só o atalho do WhatsApp (depois do hero);
// com itens escolhidos vira o resumo do pedido com o botão de enviar.
export default function OrderDock({ box, total, onClear }) {
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setPastHero(y > window.innerHeight * 0.6));

  return (
    <div className="dock">
      <AnimatePresence mode="wait">
        {total > 0 ? (
          <motion.div key="order" className="dock__order" role="status" {...enter}>
            <div className="dock__summary">
              <span className="dock__label">Seu pedido</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.strong
                  key={total}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0, transition: SPRING_UI }}
                  exit={{ opacity: 0, y: 6, transition: { duration: 0.1 } }}
                >
                  {unitLabel(total)}
                </motion.strong>
              </AnimatePresence>
            </div>
            <button type="button" className="dock__clear" onClick={onClear} aria-label="Limpar o pedido">
              <Trash size={18} weight="bold" aria-hidden="true" />
            </button>
            <a
              className="btn btn--primary"
              href={whatsappLink(buildOrderMessage(box))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>Enviar pedido</span>
            </a>
          </motion.div>
        ) : (
          pastHero && (
            <motion.a
              key="fab"
              className="dock__fab"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pedir no WhatsApp"
              {...enter}
            >
              <WhatsappLogo size={28} weight="fill" aria-hidden="true" />
            </motion.a>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
