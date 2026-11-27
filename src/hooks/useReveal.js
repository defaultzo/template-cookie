import { useEffect } from 'react';

// Revela elementos [data-reveal] uma única vez, quando entram na viewport.
// Marca com data-shown (e não com classe): o React reescreve className quando o
// estado muda, e uma classe posta à mão sumiria junto, escondendo o elemento de novo.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-shown', ''));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-shown', '');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.12 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
