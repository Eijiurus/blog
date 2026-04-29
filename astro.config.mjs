// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import icon from 'astro-icon';
import remarkCallout from '@r4ai/remark-callout';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://blog.eijiurus.com',
  integrations: [
    expressiveCode({
      themes: ['github-dark', 'github-light'],
      themeCssSelector: (theme) =>
        `[data-theme='${theme.name === 'github-dark' ? 'dark' : 'light'}']`,
      styleOverrides: {
        borderRadius: '4px',
        borderColor: 'var(--border)',
        codeBackground: 'var(--code-bg)',
        frames: { shadowColor: 'transparent' },
      },
      defaultProps: { wrap: true },
    }),
    icon(),
    mdx(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [remarkCallout, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});