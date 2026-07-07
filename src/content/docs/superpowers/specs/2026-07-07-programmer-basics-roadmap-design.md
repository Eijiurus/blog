# 程序员基本功补课路线图设计

## 背景

这个系列面向作者自己：一个通信工程背景、参加过算法竞赛、已经从事程序员相关工作的工程师。当前目标不是写一套权威教程，而是一边补齐基础知识，一边把学习过程、实验过程和逐渐形成的工作方法沉淀下来。

系列不围绕某个具体公司业务展开，而是服务于通用工程能力建设，重点覆盖后端、高性能、架构、工程工具链和 AI-native 工程能力。

## 系列定位

主标题建议：

- 程序员基本功补课

可选副标题：

- 从工程工具、后端系统到 AI-native 工作流

核心定位：

> 这是一个边学边写的个人技术成长路线。前期以学习笔记为主，补清楚基础概念；中期通过问题复盘建立排障和工程判断；后期逐渐沉淀成个人工作流和工程手册。

这个系列允许从“不懂”开始，但每篇文章都需要尽量做到：

- 概念能用自己的话复述。
- 命令或代码尽量亲自跑过。
- 结论知道适用边界。
- 暂时没搞懂的问题明确留下。

## 总体路线

系列分成三个长期子系列。

### 1. 工程工具基本功

目标是让日常开发、阅读代码、调试、协作和交付更稳定。

主题包括：

- Shell、Terminal、TTY、PATH、环境变量
- stdin、stdout、stderr、管道、重定向
- 进程、signal、exit code
- Git 对象模型、branch、HEAD、index、merge、rebase
- Docker、Dockerfile、volume、network、Compose
- CI/CD、构建、测试、发布、回滚
- 文档、自动化、Makefile、Typst、Lua

### 2. 后端与高性能基本功

目标是建立高级后端和高性能 C++ 工程师需要的底层能力。

主题包括：

- C++ 对象生命周期、RAII、move semantics、STL、模板
- 指针、引用、智能指针、内存管理
- 多线程、锁、条件变量、原子操作、并发模型
- Linux 进程、线程、文件描述符、socket、epoll、虚拟内存
- TCP/IP、HTTP、RPC、连接池、超时、重试、限流、幂等
- 数据库索引、事务、缓存、消息队列、一致性
- profiling、火焰图、sanitizer、gdb、perf
- 日志、指标、链路追踪、压测、线上排障
- 技术方案、模块边界、接口设计、架构演进

### 3. AI-native 工程基本功

目标是既能用 AI 提升工程效率，也理解其底层原理、能力边界和工程化方法。

主题包括：

- ChatGPT、Codex、Cursor、Claude Code、Copilot 等工具的工程使用
- prompt、context engineering、workflow 的区别
- AI 辅助读代码、写测试、写文档、做 code review、排查日志
- agent、tool、function calling、MCP、skill、harness engineering
- RAG、embedding、向量数据库、知识库
- tokenizer、embedding、attention、Transformer、推理过程
- KV cache、量化、模型部署的基本概念
- 线性代数、概率统计、微积分、优化等 AI 数学基础

## 写作阶段

### 阶段 1：Learning Notes

前期以学习笔记为主。文章可以短，重点是把概念从模糊变清楚。

推荐模板：

```md
## 我之前不清楚什么

## 这个概念解决什么问题

## 它和哪些概念容易混

## 一个最小实验

## 我现在的理解

## 还没搞清楚的问题

## 参考资料
```

### 阶段 2：Problem Reviews

中期开始记录真实问题或练习项目中的排查过程。

推荐模板：

```md
## 问题现象

## 我最初的猜测

## 排查过程

## 根因

## 修复方式

## 以后如何避免

## 参考资料
```

### 阶段 3：Personal Workflows

后期把多个概念和问题复盘沉淀成稳定的个人默认做法。

推荐模板：

```md
## 这个工作流解决什么问题

## 我的默认步骤

## 需要检查的风险点

## 什么时候不适用

## 可自动化的部分

## 参考资料
```

## 第一批文章路线

前期优先写基础概念，不急着写成熟工作流。

### 工程工具基本功

1. 为什么我需要补程序员基本功
2. Shell、Terminal、TTY 是什么关系
3. PATH 和环境变量：命令为什么能被找到
4. stdin、stdout、stderr：命令行程序如何交流
5. 管道和重定向到底连接了什么
6. 进程、signal、exit code：程序运行后的基本语言
7. Git 到底在保存什么
8. working tree、index、repository 分别是什么
9. HEAD、branch、commit 是什么关系
10. merge 为什么会冲突，rebase 到底改写了什么
11. Docker 镜像和容器到底有什么区别
12. Dockerfile、layer、cache、build context
13. volume、bind mount、network 和端口映射
14. CI/CD 的基本模型：lint、test、build、artifact、deploy

### 后端与高性能基本功

15. C++ 对象生命周期：对象从哪里来，到哪里去
16. RAII 为什么是 C++ 工程的核心习惯
17. 指针、引用、智能指针到底分别解决什么问题
18. move semantics 到底移动了什么
19. STL 容器背后的内存模型
20. 多线程、锁、条件变量的最小模型
21. gdb、sanitizer、perf 分别适合查什么问题
22. socket、TCP、epoll：一个后端服务如何处理连接
23. HTTP、RPC、超时、重试、幂等的基本模型
24. 数据库索引、事务、缓存和一致性问题
25. 日志、指标、链路追踪：线上系统如何被观察
26. 压测、延迟、吞吐、火焰图：性能优化从哪里开始

### AI-native 工程基本功

27. AI 不是搜索框：我应该如何用它学习基础概念
28. prompt、context、workflow 的区别
29. AI 如何辅助阅读一个陌生代码库
30. AI 如何辅助写测试和做 code review
31. agent、tool、function calling 是什么
32. MCP 是什么：AI 如何连接外部工具和数据
33. skill 是什么：把可复用流程变成能力包
34. harness engineering 是什么：如何给 AI 设计可控的工程环境
35. RAG、embedding、向量数据库入门
36. Transformer 的直觉理解：token、embedding、attention

## 高级工程师成长路线

长期目标是成为一个比较专业、极客、能独立处理复杂问题的高级工程师。能力路线包括：

1. 计算机基础：数据结构、算法、复杂度、编码、二进制、内存模型。
2. C++ 深水区：现代 C++、并发、模板、性能、工具链。
3. Linux/OS：进程、线程、虚拟内存、文件系统、socket、epoll。
4. 网络：TCP/IP、HTTP、RPC、DNS、TLS、代理、负载均衡。
5. 存储：数据库、索引、事务、缓存、消息队列、一致性。
6. 工程工具链：Shell、Git、Docker、CI/CD、调试、构建、测试。
7. 可观测性与排障：log、metric、trace、profiling、压测、复盘。
8. 架构设计：模块边界、接口设计、可测试性、演进、技术债。
9. 安全与可靠性：权限、密钥、输入校验、备份、恢复、限流、降级。
10. AI-native 工程能力：tools、agents、MCP、skills、RAG、eval、guardrails。

## 仓库组织建议

内容目录可以采用：

```txt
blog/programmer-basics/
```

文章前缀可按大主题分段：

```txt
00-why-programmer-basics.md
01-shell-terminal-tty.md
02-path-and-environment.md
03-stdin-stdout-stderr.md
...
```

Frontmatter 建议：

```md
---
title: ""
pubDate: 2026-xx-xx
description: ""
category: "Programmer Basics"
tags: []
draft: true
---
```

## 后续计划

下一步适合做两件事：

1. 先创建 `blog/programmer-basics/00-why-programmer-basics.md`，写系列开篇。
2. 为前三篇学习笔记各自整理一个更细的写作提纲和最小实验。
