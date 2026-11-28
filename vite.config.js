import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/data/site.js';

// Pasta onde o site fica publicado. No GitHub Pages o endereço é
// usuario.github.io/nome-do-repo/, então o base vira "/nome-do-repo/".
// O nome vem do GITHUB_REPOSITORY que o GitHub Actions define; rodando local é "/".
// BASE_PATH sobrescreve (ex.: domínio próprio: BASE_PATH=/).
function basePath() {
  if (process.env.BASE_PATH) return process.env.BASE_PATH;
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
  if (!repo || repo.endsWith('.github.io')) return '/';
  return `/${repo}/`;
}
const base = basePath();
const withBase = (path) => (/^(https?:)?\/\//.test(path) ? path : base + path.replace(/^\//, ''));

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Tokens de cor/fonte do site.js viram CSS. "html:root" ganha de ":root" do index.css
// independente da ordem em que os estilos carregam.
function themeCss() {
  const vars = (tokens = {}) =>
    Object.entries(tokens)
      .map(([k, v]) => `--${k}:${v};`)
      .join('');
  const fonts = `--font-display:'${site.fonts.display}',system-ui,sans-serif;--font-body:'${site.fonts.body}',system-ui,sans-serif;`;
  return (
    `html:root{${fonts}${vars(site.theme.light)}}` +
    `@media (prefers-color-scheme: dark){html:root{${vars(site.theme.dark)}}}`
  );
}

// Preenche os %PLACEHOLDERS% do index.html com os dados da loja.
function storeHtml() {
  return {
    name: 'store-html',
    transformIndexHtml(html) {
      const values = {
        STORE_TITLE: site.seo.title,
        STORE_DESCRIPTION: site.seo.description,
        STORE_SHARE_DESCRIPTION: site.seo.shareDescription,
        STORE_IMAGE: withBase(site.seo.image),
        STORE_LOGO: withBase(site.logo),
        STORE_FONTS: site.fonts.href,
        STORE_BG_LIGHT: site.theme.light?.bg ?? '#fdf8f9',
        STORE_BG_DARK: site.theme.dark?.bg ?? '#1d1412',
      };
      return html
        .replace(/%(STORE_[A-Z_]+)%/g, (match, key) => (key in values ? escape(values[key]) : match))
        .replace('</head>', `<style id="store-theme">${themeCss()}</style>\n  </head>`);
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), storeHtml()],
});
