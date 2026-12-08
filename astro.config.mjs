import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeEnhanceImages from './src/plugins/rehype-enhance-images.mjs';

export default defineConfig({
  site: 'https://www.fernandoike.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: {
          pt: 'pt-BR',
          en: 'en',
        },
      },
    }),
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: {
              className: ['heading-anchor'],
              ariaLabel: 'Link direto para esta seção',
            },
            content: {
              type: 'text',
              value: ' #',
            },
          },
        ],
        rehypeEnhanceImages,
      ],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-default',
      },
      defaultColor: false,
      wrap: false,
      langAlias: {
        Python: 'python',
        HTML: 'html',
      },
    },
  },
});
