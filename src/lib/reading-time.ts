// 中文按字数、英文按词数分别估算：中文约 400 字/分钟，英文约 200 词/分钟
const CJK_PER_MINUTE = 400;
const WORDS_PER_MINUTE = 200;

/** 根据 Markdown 原文估算阅读时长（分钟），至少 1 分钟 */
export function getReadingTime(markdown = ''): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, '') // 代码块一般是扫读，不计入
    .replace(/!\[.*?\]\(.*?\)/g, ''); // 图片语法

  const cjk = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = text.replace(/\p{Script=Han}/gu, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0;

  return Math.max(1, Math.round(cjk / CJK_PER_MINUTE + words / WORDS_PER_MINUTE));
}
