// =====================================================================
// CONFIGURAÇÃO DA LOJA
// Este é o único arquivo que você precisa editar para criar uma nova loja.
// Textos, produtos, cores, fotos, SEO e seções ligam/desligam por aqui.
// As fotos ficam em /public (ex.: /public/produtos/foto.jpg -> '/produtos/foto.jpg').
// Os dados abaixo são de demonstração. Troque pelos do cliente.
// Este arquivo também é lido pelo vite.config.js (SEO e cores no index.html),
// então mantenha aqui só dados: nada de import, window ou document.
// =====================================================================

export const site = {
  // --- Identidade -----------------------------------------------------
  name: 'Sua Marca',
  tagline: 'Uma frase curta que resume o seu negócio.',
  logo: '/logo.svg', // quadrado, aparece redondo no header e no rodapé
  city: 'Sua cidade-UF',
  instagram: 'suamarca', // sem @; deixe '' para esconder
  whatsapp: '5511900000000', // DDI + DDD + número, só dígitos

  // --- Como a loja funciona (usado no "Como pedir" e nas dúvidas) ------
  leadTime: '24 horas',
  delivery: 'Entrega na sua região ou retirada combinada',
  payment: 'Pix, dinheiro ou cartão',
  shelfLife: 'até 5 dias',

  // Nome do produto no resumo do pedido ("3 itens")
  unit: { singular: 'item', plural: 'itens' },
  maxPerItem: 99,

  // --- SEO / compartilhamento (vai para o index.html) ------------------
  seo: {
    title: 'Sua Marca | Produtos sob encomenda',
    description:
      'Sua Marca: produtos feitos sob encomenda. Escolha os itens, monte seu pedido e envie pelo WhatsApp.',
    shareDescription: 'Monte seu pedido e envie pelo WhatsApp.',
    image: '/produtos/produto-1.svg',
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
  default: `Oi, ${site.name}! Quero fazer um pedido.`,
  orderIntro: `Oi, ${site.name}! Quero encomendar:`,
  orderOutro: 'Pode me passar o valor e as datas disponíveis?',
};

export const nav = [
  { href: '#produtos', label: 'Produtos' },
  { href: '#como-pedir', label: 'Como pedir' },
  { href: '#duvidas', label: 'Dúvidas' },
];

// --- Hero -------------------------------------------------------------
// No título, o trecho entre *asteriscos* ganha a cor de destaque.
// stage: até 3 fotos de produto (quadradas, fundo recortado fica melhor).
export const hero = {
  title: 'O título principal da sua loja, *em destaque*.',
  lead: 'Um parágrafo curto explicando o que você vende, para quem e por que vale a pena pedir.',
  primaryCta: 'Montar meu pedido',
  secondaryCta: 'Pedir no WhatsApp',
  stage: [
    { src: '/produtos/produto-2.svg', alt: 'Foto do produto 2' },
    { src: '/produtos/produto-3.svg', alt: 'Foto do produto 3' },
    { src: '/produtos/produto-1.svg', alt: 'Foto do produto 1' },
  ],
};

// Faixa que corre abaixo do hero: nomes dos produtos + estes extras.
export const marqueeExtras = ['Feito à mão', 'Sob encomenda'];

// --- Produtos ---------------------------------------------------------
// id: único, sem espaço. price: número em reais, ou null para "Sob consulta".
// O primeiro produto aparece em destaque (card maior).
// Fotos: quadradas, 800px ou mais.
export const productsSection = {
  title: 'Escolha seus produtos',
  text: 'Adicione quantos quiser de cada um. Quando terminar, é só enviar o pedido pelo WhatsApp.',
};

export const products = [
  {
    id: 'produto-1',
    name: 'Produto em destaque',
    description: 'Descrição curta do produto: o que é, ingredientes ou material, tamanho.',
    image: '/produtos/produto-1.svg',
    price: 29.9,
  },
  {
    id: 'produto-2',
    name: 'Produto 2',
    description: 'Descrição curta do produto em uma ou duas linhas.',
    image: '/produtos/produto-2.svg',
    price: 19.9,
  },
  {
    id: 'produto-3',
    name: 'Produto 3',
    description: 'Descrição curta do produto em uma ou duas linhas.',
    image: '/produtos/produto-3.svg',
    price: 19.9,
  },
  {
    id: 'produto-4',
    name: 'Produto 4',
    description: 'Descrição curta do produto em uma ou duas linhas.',
    image: '/produtos/produto-4.svg',
    price: null,
  },
  {
    id: 'produto-5',
    name: 'Produto 5',
    description: 'Descrição curta do produto em uma ou duas linhas.',
    image: '/produtos/produto-5.svg',
    price: null,
  },
];

// --- Destaques (bento) ------------------------------------------------
// icon: um nome de ícone de src/lib/icons.js
export const highlights = {
  title: 'Por que escolher a gente',
  photo: {
    src: '/produtos/destaque.svg',
    alt: 'Foto de destaque',
    title: 'Seu principal diferencial',
    text: 'Uma frase que mostra o que torna o seu produto especial.',
  },
  cards: [
    {
      icon: 'handHeart',
      title: 'Segundo diferencial',
      text: 'Explique em uma ou duas frases um motivo para o cliente confiar em você.',
    },
    {
      icon: 'gift',
      title: 'Terceiro diferencial',
      text: 'Presentes, eventos, encomendas especiais ou o que fizer sentido para o negócio.',
    },
  ],
  // Card do Instagram (some sozinho se site.instagram estiver vazio)
  instagram: {
    text: 'Novidades, lançamentos e bastidores.',
    images: ['/produtos/produto-4.svg', '/produtos/produto-5.svg', '/produtos/produto-1.svg'],
  },
};

// --- Como pedir -------------------------------------------------------
export const stepsSection = { title: 'Pedir é fácil' };

export const steps = [
  {
    icon: 'bag',
    title: 'Escolha os produtos',
    text: 'Monte seu pedido aqui na página, com a quantidade que quiser de cada item.',
  },
  {
    icon: 'chat',
    title: 'Envie pelo WhatsApp',
    text: `O pedido já vai escrito. A gente confirma valor, dia e horário. Peça com ${site.leadTime} de antecedência.`,
  },
  {
    icon: 'truck',
    title: 'Receba em casa',
    text: `${site.delivery}.`,
  },
];

// --- Campanha sazonal (Natal, Páscoa, Dia das Mães...) ----------------
// enabled: false esconde a seção.
export const seasonal = {
  enabled: true,
  icon: 'gift',
  title: 'Título da campanha da época',
  text: 'Use este espaço para datas especiais: Natal, Páscoa, Dia das Mães, Black Friday... Encomende cedo para garantir a sua data.',
  cta: 'Quero aproveitar',
  message: `Oi, ${site.name}! Quero saber mais sobre a campanha. Pode me passar as opções e os valores?`,
  images: ['/produtos/produto-2.svg', '/produtos/produto-1.svg', '/produtos/produto-3.svg'],
};

// --- Dúvidas ----------------------------------------------------------
export const faqSection = { title: 'Dúvidas frequentes' };

export const faq = [
  {
    q: 'Com quanto tempo de antecedência preciso encomendar?',
    a: `Pedimos pelo menos ${site.leadTime}. Para eventos e pedidos em quantidade, avise com alguns dias para garantir a data.`,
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
    q: 'Qual a validade dos produtos?',
    a: `Os produtos duram ${site.shelfLife}. Na entrega a gente explica a melhor forma de conservar.`,
  },
  {
    q: 'Dá pra encomendar para presente ou evento?',
    a: 'Dá sim. Fazemos pedidos para presente, lembrancinhas e encomendas corporativas. Conta pra gente a ocasião e a quantidade pelo WhatsApp.',
  },
];
