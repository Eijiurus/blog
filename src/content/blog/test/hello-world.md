---
title: "Hello, eijiurus"
pubDate: 2026-04-28
description: "First post on the rebuilt blog."
category: "Meta"
tags: ["astro", "design"]
---

This is the first post on the rebuilt blog. The point is to put real content in front of the design system so I can see whether the typography actually breathes.

## Mixed scripts

英文和中文混排是这个博客的常态。Space Grotesk 处理拉丁字符，LXGW WenKai 处理汉字。

## Code

```ts
async function fetchPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
```

```ts title="src/server.ts" {3-5} ins={7}
import express from 'express';
const app = express();
app.use((req, res, next) => {
  console.log(req.path);
  next();
});
app.get('/', (_, res) => res.send('hi'));
```

Inline code like `getStaticPaths()` should be visually distinct but not loud.

## Callout

> [!note] A note callout
> If `@r4ai/remark-callout` is wired up, this should render with a colored left border.

> [!note] Just a note
> The sky is blue.

> [!warning]
> Edge-triggered epoll requires fully draining the socket on every event.

> [!tip] Performance tip
> Reuse buffers across requests when possible.

> [!danger] Footgun
> Forgetting to set `O_NONBLOCK` on accepted sockets in edge-triggered mode will deadlock you.

> [!note]
> A note callout. Blue.

> [!tip] Custom title here
> Tip callout, green.

> [!warning]
> Warning, amber.

> [!danger]
> Danger, red.

> [!question]
> Question, orange.

> [!example]
> Example, purple.

> [!quote]
> Quote, gray.

> [!abstract]
> Abstract, cyan.

> [!info]+ Foldable
> This callout is foldable because of the `+`. Click the title to fold/unfold.

> [!note]+ Open by default (Obsidian "+" syntax)
> Click the title to fold this. The chevron rotates 90° and the body slides up.
> 
> Try with multiple paragraphs so you can see the animation length.

> [!warning]- Collapsed by default
> Click the title to expand. Chevron rotates back to point down.

## A list

- One item
- Another item with `inline code` in it
- A third item with [a link](#) in it

## Math


Inline math: the bandwidth-delay product is $BDP = bandwidth \times RTT$.

Block math:

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

For TCP throughput on a lossy link:

$$
\text{Throughput} \le \frac{MSS \cdot C}{RTT \cdot \sqrt{p}}
$$