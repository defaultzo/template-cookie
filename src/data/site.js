// =====================================================================
// CONFIGURAÇÃO DA LOJA
// Este é o único arquivo que você precisa editar para criar uma nova loja.
// Textos, produtos, cores, fotos, SEO e seções ligam/desligam por aqui.
// As fotos ficam em /public (ex.: /public/produtos/foto.jpg -> '/produtos/foto.jpg').
// Os dados abaixo são de uma loja fictícia (Fornada, cookies artesanais) para
// demonstração. As imagens em /public/produtos são ilustrações: troque pelas
// fotos reais do cliente.
// Este arquivo também é lido pelo vite.config.js (SEO e cores no index.html),
// então mantenha aqui só dados: nada de import, window ou document.
// =====================================================================

export const site = {
  // --- Identidade -----------------------------------------------------
  name: 'Fornada',
  tagline: 'Cookies grandes, recheados e assados no dia.',
  logo: '/logo.svg', // quadrado, aparece redondo no header e no rodapé
  city: 'Vila Aurora-SP',
  instagram: 'fornada.cookies', // sem @; deixe '' para esconder
  whatsapp: '5511900000000', // DDI + DDD + número, só dígitos

  // --- Como a loja funciona (usado no "Como pedir" e nas dúvidas) ------
  leadTime: '24 horas',
  delivery: 'Entrega em Vila Aurora e região, ou retirada combinada',
  payment: 'Pix, dinheiro ou cartão na entrega',
  shelfLife: 'até 5 dias',

  // Nome do produto no resumo do pedido ("3 cookies")
  unit: { singular: 'cookie', plural: 'cookies' },
  maxPerItem: 99,

  // --- SEO / compartilhamento (vai para o index.html) ------------------
  seo: {
    title: 'Fornada | Cookies artesanais sob encomenda em Vila Aurora',
    description:
      'Fornada: cookies grandes e recheados, assados no dia da entrega em Vila Aurora-SP. Escolha os sabores, monte sua caixa e peça pelo WhatsApp.',
    shareDescription: 'Cookies recheados assados no dia. Monte sua caixa e peça pelo WhatsApp.',
    image: '/produtos/classico.svg',
  },

  // --- Cores ------------------------------------------------------------
  // Só a cor de destaque já muda a cara da loja. Qualquer token de
  // src/index.css (--bg, --ink, --tint...) pode ser sobrescrito aqui,
  // sem o "--". Deixe {} para usar o padrão do CSS.
  theme: {
    light: {
      accent: '#c2386c',
      'accent-hover': '#a82c5b',
      'accent-ink': '#ffffff',
      'accent-soft': '#fbe1ea',
      'accent-soft-ink': '#8f2350',
    },
    dark: {
      accent: '#ff7aa8',
      'accent-hover': '#ff94ba',
      'accent-ink': '#2a0d18',
      'accent-soft': '#3d2129',
      'accent-soft-ink': '#ffc2d6',
    },
  },

  // --- Fontes (Google Fonts) ------------------------------------------
  fonts: {
    display: 'Bricolage Grotesque',
    body: 'Figtree',
    href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap',
  },
};

// --- Mensagens de WhatsApp --------------------------------------------
export const messages = {
  default: `Oi, ${site.name}! Quero encomendar cookies.`,
  orderIntro: `Oi, ${site.name}! Quero encomendar:`,
  orderOutro: 'Pode me passar o valor final e as datas disponíveis?',
};

export const nav = [
  { href: '#produtos', label: 'Sabores' },
  { href: '#como-pedir', label: 'Como pedir' },
  { href: '#duvidas', label: 'Dúvidas' },
];

// --- Hero -------------------------------------------------------------
// No título, o trecho entre *asteriscos* ganha a cor de destaque.
// stage: fotos de produto (quadradas). Aparecem 3 por vez; com mais de 3,
// elas vão trocando sozinhas a cada `interval` milissegundos.
export const hero = {
  interval: 3500,
  title: 'Cookie grande, recheado e *assado no dia*.',
  lead: 'Massa crocante por fora, macia por dentro e recheio que escorre. Escolha os sabores, monte sua caixa e a gente assa pra você.',
  primaryCta: 'Montar minha caixa',
  secondaryCta: 'Pedir no WhatsApp',
  stage: [
    { src: '/produtos/double-chocolate.svg', alt: 'Cookie double chocolate' },
    { src: '/produtos/red-velvet.svg', alt: 'Cookie red velvet com chocolate branco' },
    { src: '/produtos/classico.svg', alt: 'Cookie clássico com gotas de chocolate' },
    { src: '/produtos/doce-de-leite.svg', alt: 'Cookie recheado de doce de leite' },
    { src: '/produtos/pistache.svg', alt: 'Cookie de pistache com chocolate branco' },
  ],
};

// Faixa que corre abaixo do hero: nomes dos produtos + estes extras.
// icon: um nome de ícone de src/lib/icons.js
export const marquee = {
  icon: 'cookie',
  extras: ['Assado no dia', 'Feito à mão'],
};

// --- Produtos ---------------------------------------------------------
// id: único, sem espaço. price: número em reais, ou null para "Sob consulta".
// O primeiro produto aparece em destaque (card maior).
// Fotos: quadradas, 800px ou mais.
export const productsSection = {
  title: 'Escolha seus sabores',
  text: 'Cada cookie tem cerca de 120 g. Adicione quantos quiser de cada sabor e envie o pedido pelo WhatsApp.',
};

export const products = [
  {
    id: 'classico',
    name: 'Clássico',
    description: 'O que começou tudo: massa amanteigada, bordas douradas e muito pedaço de chocolate ao leite.',
    image: '/produtos/classico.svg',
    price: 12,
  },
  {
    id: 'double-chocolate',
    name: 'Double chocolate',
    description: 'Massa de cacau com pedaços de chocolate meio amargo e chocolate branco.',
    image: '/produtos/double-chocolate.svg',
    price: 13,
  },
  {
    id: 'red-velvet',
    name: 'Red velvet',
    description: 'Massa vermelha aveludada com gotas generosas de chocolate branco.',
    image: '/produtos/red-velvet.svg',
    price: 14,
  },
  {
    id: 'doce-de-leite',
    name: 'Doce de leite',
    description: 'Recheado com doce de leite de panela e finalizado com fio de caramelo.',
    image: '/produtos/doce-de-leite.svg',
    price: 14,
  },
  {
    id: 'pistache',
    name: 'Pistache',
    description: 'Massa com pasta de pistache, pistache picado e chocolate branco.',
    image: '/produtos/pistache.svg',
    price: 16,
  },
];

// --- Destaques (bento) ------------------------------------------------
// icon: um nome de ícone de src/lib/icons.js
export const highlights = {
  title: 'Do forno direto pra sua caixa',
  photo: {
    src: '/produtos/destaque.svg',
    alt: 'Cookie partido ao meio com recheio de doce de leite escorrendo',
    title: 'Recheio de verdade',
    text: 'Partiu ao meio, o recheio escorre. É assim em todo sabor recheado.',
  },
  cards: [
    {
      icon: 'handHeart',
      title: 'Feito à mão, em pequenas fornadas',
      text: 'Cada encomenda é assada no dia da entrega. Nada de cookie parado em vitrine.',
    },
    {
      icon: 'gift',
      title: 'Pronto pra presentear',
      text: 'Caixas de 4, 6 ou 12 cookies para aniversário, lembrancinha ou aquele mimo sem motivo.',
    },
  ],
  // Card do Instagram (some sozinho se site.instagram estiver vazio)
  instagram: {
    text: 'Sabor do mês, novidades e bastidores da cozinha.',
    images: ['/produtos/pistache.svg', '/produtos/doce-de-leite.svg', '/produtos/red-velvet.svg'],
  },
};

// --- Como pedir -------------------------------------------------------
export const stepsSection = { title: 'Pedir é fácil' };

export const steps = [
  {
    icon: 'cookie',
    title: 'Escolha os sabores',
    text: 'Monte sua caixa aqui na página, com quantos cookies quiser de cada sabor.',
  },
  {
    icon: 'chat',
    title: 'Envie pelo WhatsApp',
    text: `O pedido já vai escrito. A gente confirma valor, dia e horário. Peça com ${site.leadTime} de antecedência.`,
  },
  {
    icon: 'truck',
    title: 'Receba quentinho',
    text: `${site.delivery}. Os cookies saem do forno no dia da entrega.`,
  },
];

// --- Campanha sazonal (Natal, Páscoa, Dia das Mães...) ----------------
// enabled: false esconde a seção.
export const seasonal = {
  enabled: true,
  icon: 'gift',
  title: 'Natal com cookie é outro Natal',
  text: 'Caixas de presente para família, amigos, professores e empresas. As datas de dezembro acabam rápido, garanta a sua.',
  cta: 'Quero a caixa de Natal',
  message: `Oi, ${site.name}! Quero encomendar caixas de cookies de Natal. Pode me passar as opções e os valores?`,
  images: ['/produtos/double-chocolate.svg', '/produtos/classico.svg', '/produtos/red-velvet.svg'],
};

// --- Dúvidas ----------------------------------------------------------
export const faqSection = { title: 'Dúvidas frequentes' };

export const faq = [
  {
    q: 'Com quanto tempo de antecedência preciso encomendar?',
    a: `Pedimos pelo menos ${site.leadTime}. Para festas, eventos e presentes em quantidade, avise com alguns dias para garantir a data.`,
  },
  {
    q: 'Vocês entregam?',
    a: `${site.delivery}. A taxa e o horário são combinados pelo WhatsApp na hora do pedido.`,
  },
  {
    q: 'Quais as formas de pagamento?',
    a: `${site.payment}.`,
  },
  {
    q: 'Como conservar os cookies?',
    a: `Guarde em pote bem fechado, em temperatura ambiente, e consuma em ${site.shelfLife}. Para o recheio voltar a ficar cremoso, aqueça de 10 a 15 segundos no micro-ondas.`,
  },
  {
    q: 'Dá pra encomendar para presente ou evento?',
    a: 'Dá sim. Montamos caixas para presente, lembrancinhas e encomendas corporativas. Conta pra gente a ocasião e a quantidade pelo WhatsApp.',
  },
];
