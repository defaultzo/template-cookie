// Ícones disponíveis para usar pelo nome em src/data/site.js.
// Para adicionar: importe de https://phosphoricons.com e coloque no mapa.
import {
  Cake,
  ChatCircleDots,
  Coffee,
  Cookie,
  Gift,
  HandHeart,
  Heart,
  Leaf,
  ShoppingBagOpen,
  Sparkle,
  Star,
  Truck,
} from '@phosphor-icons/react';

export const icons = {
  bag: ShoppingBagOpen,
  cake: Cake,
  chat: ChatCircleDots,
  coffee: Coffee,
  cookie: Cookie,
  gift: Gift,
  handHeart: HandHeart,
  heart: Heart,
  leaf: Leaf,
  sparkle: Sparkle,
  star: Star,
  truck: Truck,
};

export const getIcon = (name) => icons[name] ?? Sparkle;
