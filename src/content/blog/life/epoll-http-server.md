---
title: "Building an HTTP server with epoll and a thread pool"
pubDate: 2026-03-12
description: "Notes from writing a C++ HTTP server from scratch — why edge-triggered epoll, what the thread pool actually does, and the bugs I hit along the way."
category: "Systems"
tags: ["cpp", "epoll", "networking"]
---

I've been building a small HTTP server in C++ to internalize the systems-programming concepts I keep reading about. The architecture is unremarkable on paper — epoll on the main thread, a thread pool for request handling, edge-triggered for performance — but writing it taught me where the real complexity lives.

## Why edge-triggered

Level-triggered epoll keeps notifying you while a fd is readable. Edge-triggered notifies once per state change, which means you must drain the socket fully on every notification or you'll lose events. This is the bug I hit first.

## The thread pool isn't optional

A naive design hands each accepted connection to a new thread. This is fine for ten connections and catastrophic for ten thousand. The pool keeps a fixed number of workers and a task queue, which bounds memory and avoids the cost of `pthread_create` per request.

More notes to come once I add HTTP/1.1 keep-alive properly.