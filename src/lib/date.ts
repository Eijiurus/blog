// frontmatter 里的 2026-11-08 会被解析成 UTC 零点，格式化时也固定用 UTC，
// 否则在不同时区的机器上构建（比如本地 +08:00、CI 是 UTC）可能差出一天
const full = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const short = new Intl.DateTimeFormat('zh-CN', {
  month: '2-digit',
  day: '2-digit',
  timeZone: 'UTC',
});

/** 2026年11月8日 */
export const formatDate = (date: Date) => full.format(date);

/** 11/08 */
export const formatShortDate = (date: Date) => short.format(date);

/** 2026-11-08，用于 <time datetime> */
export const toISODate = (date: Date) => date.toISOString().slice(0, 10);
