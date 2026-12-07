---
tags: [architecture, configuration]
max_turns: 10
timeout_seconds: 240
allowed_tools: [Read, Glob, Grep, Skill]
---

We're changing which transfers make the daily payout export. Where does that rule live? Please draw the production path from the batch entry point to where the IDs end up. I saw two writers and couldn't tell which one we use.
