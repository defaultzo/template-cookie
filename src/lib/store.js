// Funções derivadas da configuração. Não precisa editar para criar uma loja nova.
import { products, messages, site } from '../data/site.js';

// Caminho de arquivo em /public (ex.: '/logo.svg') com o prefixo do deploy.
// No GitHub Pages o site fica em /nome-do-repo/, então '/logo.svg' sozinho quebraria.
export const asset = (path) =>
  /^(https?:)?\/\//.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, '');

export const instagramUrl = site.instagram ? `https://www.instagram.com/${site.instagram}/` : null;

export const whatsappLink = (text = messages.default) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const unitLabel = (n) => `${n} ${n === 1 ? site.unit.singular : site.unit.plural}`;

export function buildOrderMessage(box) {
  const lines = products.filter((f) => box[f.id] > 0).map((f) => `• ${box[f.id]}x ${f.name}`);
  const total = Object.values(box).reduce((sum, n) => sum + n, 0);
  return [messages.orderIntro, '', ...lines, '', `Total: ${unitLabel(total)}`, messages.orderOutro].join('\n');
}

export const formatPrice = (value) =>
  value == null ? 'Sob consulta' : value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// "texto *destaque* texto" -> partes com { text, em }
export const splitEmphasis = (text) =>
  text.split(/\*(.+?)\*/).map((part, i) => ({ text: part, em: i % 2 === 1 }));
