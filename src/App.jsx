import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Products from './components/Products.jsx';
import Highlights from './components/Highlights.jsx';
import HowToOrder from './components/HowToOrder.jsx';
import Seasonal from './components/Seasonal.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import OrderDock from './components/OrderDock.jsx';
import { seasonal, site } from './data/site.js';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  // Pedido montado pelo cliente: { [idDoProduto]: quantidade }
  const [box, setBox] = useState({});
  useReveal();

  const change = useCallback((id, delta) => {
    setBox((prev) => {
      const next = Math.max(0, Math.min(site.maxPerItem, (prev[id] ?? 0) + delta));
      const copy = { ...prev, [id]: next };
      if (next === 0) delete copy[id];
      return copy;
    });
  }, []);

  const clear = useCallback(() => setBox({}), []);
  const total = useMemo(() => Object.values(box).reduce((s, n) => s + n, 0), [box]);

  return (
    // reducedMotion="user": com movimento reduzido, o Motion corta transform e mantém opacidade
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Products box={box} onChange={change} />
        <Highlights />
        <HowToOrder />
        {seasonal.enabled && <Seasonal />}
        <Faq />
      </main>
      <Footer />
      <OrderDock box={box} total={total} onClear={clear} />
    </MotionConfig>
  );
}
