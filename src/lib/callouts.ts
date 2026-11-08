import type { Callout, Options } from '@r4ai/remark-callout';

/** 提示块类型 → 默认中文标题 */
const TITLES: Record<string, string> = {
  note: '注意',
  info: '信息',
  tip: '提示',
  important: '重要',
  success: '答案',
  question: '问题',
  warning: '警告',
  caution: '小心',
  danger: '危险',
  bug: 'Bug',
  example: '示例',
  quote: '引用',
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// 插件没有直接修改默认标题的选项，没写标题时它会用首字母大写的类型名（如 "Note"）。
// 这里把 callouts 设成空数组，让每个提示块都经过 onUnknownCallout，
// 再把这种自动生成的英文标题换成中文；自己写了标题的保持不变。
export const calloutOptions: Options = {
  callouts: [],
  onUnknownCallout: (callout: Callout) => {
    const isDefaultTitle = callout.title === capitalize(callout.type);
    const zh = TITLES[callout.type.toLowerCase()];
    return isDefaultTitle && zh ? { ...callout, title: zh } : callout;
  },
};
