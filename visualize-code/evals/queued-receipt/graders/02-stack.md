---
type: llm
focus: last_message
weight: 1
---

The picture shows consume calling render, which calls render again and fails on the amount lookup. It accounts for both consume entries as one invocation that re-raised the error, either by annotating that frame or by marking the re-raise separately. Drawing consume calling itself or adding the HTTP handler as a worker frame fails.
