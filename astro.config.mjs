// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkCallout from '@r4ai/remark-callout';
import tailwindcss from '@tailwindcss/vite';
import expressiveCode from 'astro-expressive-code';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { calloutOptions } from './src/lib/callouts.ts';

// https://astro.build/config
export default defineConfig({
  // 站点的正式地址：以后生成 RSS、sitemap、分享卡片的绝对链接都靠它
  site: 'https://blog.eijiurus.com',
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // 必须放在 mdx() 前面，它要先接管代码块，MDX 才能用上
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      // 代码块主题跟随 <html data-theme>，而不是只跟随系统
      themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
      useDarkModeMediaQuery: false,
      styleOverrides: {
        borderRadius: '8px',
        borderColor: 'var(--border)',
        codeBackground: 'var(--surface)',
        codeFontFamily: "'Geist Mono Variable', ui-monospace, 'SF Mono', Menlo, monospace",
        codeFontSize: '0.875rem',
        uiFontFamily: "'Quicksand Variable', sans-serif",
        // 高亮 / 新增 / 删除行的底色：降低浓度，标记色相对齐强调色
        textMarkers: {
          markHue: '255',
          defaultChroma: '30',
          backgroundOpacity: '20%',
          borderOpacity: '60%',
        },
        frames: {
          shadowColor: 'transparent',
          editorTabBarBackground: 'var(--surface)',
          editorActiveTabBackground: 'var(--bg)',
          editorActiveTabIndicatorTopColor: 'transparent',
          editorActiveTabIndicatorBottomColor: 'var(--accent)',
          terminalTitlebarBackground: 'var(--surface)',
          terminalBackground: 'var(--surface)',
          terminalTitlebarBorderBottomColor: 'var(--border)',
          editorTabBarBorderBottomColor: 'var(--border)',
        },
      },
      defaultProps: { wrap: true },
    }),
    mdx(),
  ],

  markdown: {
    // Astro 7 默认用 Sätteri 处理 Markdown；这里换成 remark/rehype 管线，
    // 因为数学公式和提示块依赖的插件只有这套生态里有
    processor: unified({
      remarkPlugins: [remarkMath, [remarkCallout, calloutOptions]],
      rehypePlugins: [rehypeKatex],
      remarkRehype: {
        footnoteLabel: '脚注',
        footnoteBackLabel: '返回正文',
        // 默认会给"脚注"标题加 sr-only（只给读屏软件看），这里让它正常显示
        footnoteLabelProperties: {},
      },
    }),
  },
});
