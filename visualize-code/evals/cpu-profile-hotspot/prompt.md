---
tags: [profile]
max_turns: 10
timeout_seconds: 240
allowed_tools: [Read, Glob, Grep, Skill]
---

Our /export endpoint is slow. I ran perf at 99 Hz for 30 seconds during the load test and folded the stacks into export.folded. Can you draw where the CPU time goes and the order the steps run in? We're trying to decide whether to optimize load_rows or render first. Plain text is fine.
