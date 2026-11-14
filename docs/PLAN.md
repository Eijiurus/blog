# 个人博客重建：设计方案与计划

> 目标：从零搭建一个用于**学习笔记**和**生活记录**的个人博客；过程中亲手写每一层代码，做完能完全看懂这个项目；技术栈贴近现在专业前端开发者的实际选择。
>
> 域名沿用 `blog.eijiurus.com`。旧文章不迁移，全部从新写起。
>
> **已确定**：框架用 Astro；代码由 Claude 编写并逐一讲解，我负责完全读懂；风格**简约、优雅、现代**。

---

## 1. 技术选型

| 层 | 选择 | 为什么选它 / 能学到什么 |
| --- | --- | --- |
| 框架 | **Astro 7** | 内容型网站的主流选择：默认输出零 JS 的静态 HTML，需要交互的地方再按需"激活"（Islands 架构）。能学到组件化、文件路由、静态生成（SSG）。 |
| 语言 | **TypeScript（strict）** | 现在前端工程的标配。从 frontmatter 的类型校验开始就会用到。 |
| 样式 | **Tailwind CSS v4** + CSS 变量 | 原子化 CSS 是现在的主流写法；v4 用 `@theme` 在 CSS 里定义设计 token，同时能学到现代 CSS（OKLCH 颜色、`:has()`、容器查询）。 |
| 交互组件 | **React 19**（只用在 island 里） | 业界最常用的 UI 库。只给搜索面板这类需要交互的组件用，不拖慢整站。 |
| 内容 | Markdown / **MDX** + Content Collections + **Zod** | 文章就是文件，frontmatter 用 schema 校验，写错字段构建直接报错。 |
| 代码高亮 | **Expressive Code**（基于 Shiki） | VS Code 同款高亮引擎，支持标题、行高亮、diff、复制按钮。 |
| 数学 / 提示块 | KaTeX、remark-callout | 学习笔记需要（旧文章用了 `> [!success]-` 这种写法）。 |
| 搜索 | **Pagefind** | 构建时生成索引的静态搜索，不需要后端。 |
| 动效 | **View Transitions API** | 浏览器原生的页面切换动画，Astro 内置支持。 |
| 代码质量 | **Biome**（lint + format）、`astro check` | 一个工具同时负责格式化和 lint，比 ESLint + Prettier 快、配置少。 |
| 包管理 | **pnpm** | 和旧项目一致，也是现在用得最多的选择。 |
| 部署 | **GitHub Actions → GitHub Pages** | 推送到 main 自动构建、发布，绑定自定义域名。 |
| 可选扩展 | Giscus 评论、Umami 统计、Satori 生成 OG 图 | 主体完成后再加。 |

**为什么不用 Next.js？** Next.js 更适合有登录、数据库、服务端逻辑的应用；对博客来说它太重了，还会给每个页面都带上 React 运行时。Astro + React island 既能学到 React，又能拿到更好的性能。以后想学 Next.js，可以单独做一个小项目。

---

## 2. 设计方向

**风格：简约、优雅、现代。** 内容优先，靠排版和留白撑起质感，而不是靠装饰。可以参考这些专业开发者的博客：

- [antfu.me](https://antfu.me)：极简、留白多、细节动效
- [overreacted.io](https://overreacted.io)：纯排版、阅读体验好
- [joshwcomeau.com](https://www.joshwcomeau.com)：交互式讲解、配色有个性
- [rauno.me](https://rauno.me)：交互细节、微动效

**设计原则**

1. **阅读第一**：正文行宽 65–75 字符，中英文混排字体处理好，行高 1.75 左右。
2. **一套 token**：颜色、字号、间距、圆角都定义成变量，亮色/暗色主题只是换一套变量值。
3. **颜色用 OKLCH**：更符合人眼感知，暗色模式更好调。
4. **克制的动效**：页面切换、悬停、目录高亮；尊重 `prefers-reduced-motion`。
5. **移动端优先**：先写手机布局，再加宽屏下的侧边目录。
6. **可访问性**：语义化标签、键盘可操作、对比度达标。

**视觉规范（简约优雅现代的具体落地）**

| 维度 | 规范 |
| --- | --- |
| 配色 | 中性灰阶为主（背景 / 正文 / 次要文字 / 边框 4 档），**只用一个强调色**，只出现在链接、焦点和少量高亮上 |
| 字体 | 参考 zackwu.com：正文和标题用思源宋体（Noto Serif SC），站点名 / 导航 / 目录用 Quicksand，代码用 Geist Mono |
| 字号 | 固定的字号阶梯（如 14 / 16 / 18 / 24 / 32），不随手写数值 |
| 间距 | 4px 基准（4 / 8 / 12 / 16 / 24 / 32 / 48 / 64），大量留白 |
| 布局 | 单栏居中、全站内容宽度 960px（参考 zhi0467.github.io）；≥1536px 的大屏目录浮在右侧，更小的屏幕用折叠目录 |
| 质感 | 细边框（1px、低对比）替代阴影；小圆角（6–8px）；不用渐变和大色块 |
| 动效 | 时长 150–250ms、ease-out；只用于反馈（悬停、切换），不做装饰性动画 |
| 细节 | 链接下划线偏移、选中文字颜色、聚焦描边、滚动条、`text-wrap: balance` 标题 |

**信息架构**

```
首页 /            自我介绍 + 置顶文章 + 最近更新
文章 /posts       全部文章列表（按年份分组）
  └ /posts/[slug] 文章页：标题、日期、阅读时长、标签、正文、侧边目录、上一篇/下一篇
分类 /categories/[名称]  由文章 frontmatter 的 category 自动生成
标签 /tags        标签云 → /tags/[tag]
关于 /about
搜索              ⌘K 弹出（React island + Pagefind）
RSS /rss.xml · sitemap · 404
```

**内容模型（frontmatter）**

```yaml
title: 'Jobs for CPP'
pubDate: 2026-04-03
updatedDate: 2026-05-01   # 可选
description: '...'
category: 学习             # 直接写分类名，新名称自动成为新分类
tags: [Career, C++]
cover: ./_images/cover.png # 可选，走 astro:assets 优化
draft: false               # 构建时不输出
hidden: false              # 能访问，但不出现在列表里
pinned: false              # 首页置顶
```

---

## 3. 目录结构（目标）

```
blog/
├── .github/workflows/deploy.yml
├── docs/PLAN.md                 # 本文件
├── public/                      # 原样拷贝的静态资源（favicon、CNAME）
├── src/
│   ├── components/              # Astro 组件（Header、PostCard、TOC…）
│   │   └── react/               # React island（SearchDialog…）
│   ├── content/posts/           # 文章（按主题分子目录，图片放 _images/）
│   ├── content.config.ts        # 集合定义 + Zod schema
│   ├── layouts/                 # BaseLayout、PostLayout
│   ├── lib/                     # 纯 TS 工具函数（排序、过滤、阅读时长）
│   ├── pages/                   # 文件即路由
│   └── styles/global.css        # Tailwind 入口 + 设计 token
├── astro.config.ts
├── biome.json
├── tsconfig.json
└── package.json
```

---

## 4. 分阶段计划

每个阶段的固定流程：**Claude 写代码 → 构建验证 → 逐个文件讲解做了什么、为什么这么做 → 我读懂后 commit**。

### 阶段 0：环境与规范（约 0.5 天）
- [ ] 确认 Node 22+ / pnpm 可用（当前：Node 26、pnpm 11 ✅）
- [ ] 补 `.gitignore`（顺手把已提交的 `.DS_Store` 移出仓库）、`.editorconfig`
- [ ] 了解 `package.json`、`scripts`、lockfile 分别是做什么的
- **学到**：前端工程的基础设施

### 阶段 1：项目骨架（约 1 天）
- [ ] `pnpm create astro` 选最小模板，读懂生成的每个文件
- [ ] 写 `BaseLayout`（`<head>`、meta、slot）
- [ ] 写 `Header` / `Footer` 组件，建首页和 About 页
- **学到**：`.astro` 组件语法（frontmatter 脚本 + 模板）、props、slot、文件路由

### 阶段 2：设计系统（约 1–2 天）
- [ ] 接入 Tailwind v4，在 `global.css` 用 `@theme` 定义颜色、字体、间距 token
- [x] 选字体（英文 Geist，中文用系统字体栈；正文排版 `@tailwindcss/typography` 挪到阶段 3，有了 Markdown 再调）
- [ ] 亮/暗主题：跟随系统 + 手动切换，处理首屏闪烁（FOUC）
- [ ] 按视觉规范调出一套亮色 / 暗色配色
- **学到**：原子化 CSS、设计 token、OKLCH、`prefers-color-scheme`

### 阶段 3：内容层（约 1–2 天）
- [x] `content.config.ts`：用 glob loader + Zod schema 定义 posts 集合
- [x] 文章页 `/posts/[...slug].astro`：`getStaticPaths` + `render()`
- [x] 文章列表页、`lib/posts.ts`（排序、过滤 draft/hidden、置顶）
- [x] 写第一篇新文章（如"博客搭建记录 #1"），验证 schema
- **学到**：静态生成、动态路由、类型安全的内容

### 阶段 4：阅读体验（约 1–2 天）
- [x] Expressive Code 代码块（跟随主题切换）
- [x] KaTeX 数学公式、callout 提示块
- [x] 文章目录 TOC + 滚动高亮（scroll + requestAnimationFrame）
- [x] 阅读时长、图片优化（`astro:assets`）、点击放大
- [x] 写"返回顶部"按钮和上一篇/下一篇导航
- **学到**：remark/rehype 插件管线、浏览器 API

### 阶段 5：信息架构（约 1 天）
- [x] 分类页、标签页（归档并入 `/posts`：按年份分组的列表本身就是归档）
- [x] 首页：自我介绍 + 置顶 + 最近文章
- [ ] 每个分类至少写一篇，检验各页面效果
- **学到**：数据聚合、可复用的列表组件

### 阶段 6：现代交互（约 2 天）
- [ ] View Transitions：页面切换动画、标题共享元素过渡
- [ ] 接入 React，写 ⌘K 搜索面板（React island + Pagefind）
- [ ] 理解 `client:load` / `client:idle` / `client:visible` 的区别
- [ ] 给文章卡片和链接加微交互
- **学到**：Islands 架构、hydration、React hooks

### 阶段 7：SEO 与分发（约 0.5–1 天）
- [ ] RSS、sitemap、`robots.txt`
- [ ] Open Graph / Twitter meta，canonical URL
- [ ] （可选）用 Satori 在构建时给每篇文章生成 OG 分享图
- **学到**：网站怎么被搜索引擎和社交平台识别

### 阶段 8：工程质量（约 0.5–1 天）
- [ ] Biome lint/format、`astro check` 类型检查
- [ ] Lighthouse 跑分（目标四项 ≥ 95）、可访问性检查
- [ ] （可选）Playwright 冒烟测试：关键页面能打开
- **学到**：专业项目怎么保证质量

### 阶段 9：部署上线（约 0.5 天）
- [x] GitHub Actions：install → build → deploy（lint + check 等阶段 8 做完再加到 build 前面）
- [x] `public/CNAME` 绑定 `blog.eijiurus.com`，HTTPS 由 Cloudflare 代理提供
- **学到**：CI/CD

### 阶段 10：持续扩展（随时）
- Giscus 评论（基于 GitHub Discussions）
- Umami / Cloudflare 访问统计
- "Now" 页面、读书清单、生活相册
- 写作工作流：新建文章的脚手架脚本（`pnpm new "标题"`）

---

## 5. 节奏建议

- 每次只推进一个阶段，在可运行的状态下 commit。
- 每个阶段结束时花 5 分钟回顾：这个阶段新增了哪些文件、它们之间的关系是什么。能讲清楚，才算真的懂了。
- 阶段 3 完成后博客就已经"能用"了，可以先部署一个最简版本，后面边写文章边迭代。
