// Tokens de movimento para o Motion. Espelham os de CSS em index.css (--ease-out).
export const EASE_OUT = [0.23, 1, 0.32, 1];

export const SPRING_UI = { type: 'spring', duration: 0.35, bounce: 0 };
export const SPRING_MOVE = { type: 'spring', duration: 0.45, bounce: 0 };
// Um pouco de bounce só onde há gesto: as fotos arrastáveis do hero voltam com impulso.
export const SPRING_DRAG = { type: 'spring', duration: 0.6, bounce: 0.35 };
