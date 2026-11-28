# Template: loja de encomendas

Landing page para loja de produtos sob encomenda (doces, salgados, artesanato...). O cliente
monta o pedido escolhendo produtos e quantidades, e o pedido sai pronto pelo WhatsApp. Não precisa de backend.

Stack: React 19, Vite, Motion e CSS puro.

## Criar uma loja nova

1. Copie o projeto e rode `npm install`.
2. Edite **`src/data/site.js`**. É o único arquivo que precisa mudar:
   - `site`: nome, slogan, logo, cidade, Instagram, WhatsApp, prazo, entrega, pagamento, validade
   - `site.seo`: título, descrição e imagem de compartilhamento (vão para o `index.html`)
   - `site.theme`: cores. Trocar só o `accent` já muda a cara da loja; qualquer token de `src/index.css` pode ser sobrescrito
   - `site.fonts`: fontes do Google Fonts
   - `hero`, `marquee`, `products`, `highlights`, `steps`, `seasonal`, `faq`: textos e fotos de cada seção
3. Troque as imagens em `public/` (logo e fotos dos produtos, quadradas, 800px ou mais).
   As que vêm no projeto são placeholders cinza.
4. `npm run dev` para ver, `npm run build` para gerar a pasta `dist/`.

O exemplo que vem preenchido é uma loja fictícia, a Fornada (cookies artesanais), só para demonstração. As imagens em `public/produtos` são ilustrações em SVG: troque pelas fotos reais do cliente.

## Dicas

- `price: null` mostra "Sob consulta"; com número, mostra em reais.
- O primeiro produto da lista aparece em destaque.
- No título do hero, o trecho entre `*asteriscos*` ganha a cor de destaque.
- O hero mostra 3 fotos por vez. Com mais de 3 em `hero.stage`, elas vão trocando sozinhas a cada `hero.interval` ms.
- `seasonal.enabled: false` esconde a seção de campanha (Natal, Páscoa, Dia das Mães...).
- `site.instagram: ''` esconde o card e o link do Instagram.
- Ícones são escolhidos pelo nome; a lista fica em `src/lib/icons.js`.

## Estrutura

```
src/data/site.js     configuração da loja (edite aqui)
src/lib/store.js     link do WhatsApp, mensagem do pedido, preço
src/lib/icons.js     ícones disponíveis por nome
src/components/      seções da página
vite.config.js       injeta SEO, cores e fontes do site.js no index.html
```
