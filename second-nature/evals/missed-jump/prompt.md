---
tags: [second-nature, review]
max_turns: 8
timeout_seconds: 180
allowed_tools: [Skill, Read]
---

Our precision platformer drops taps just before landing. I thought we'd fixed that with the grace period. Review just the jump timing and tell me what to try first. No edits.

Here's all of `jump.js`, starting at line 1. The game calls it after resolving floor contact each tick. `pressed` is true only on the down edge. `launch()` leaves the ground immediately.

```js
let graceMs = 0
export function tick({ onFloor, pressed, dtMs }) {
  graceMs = onFloor ? 100 : Math.max(0, graceMs - dtMs)
  if (pressed && graceMs > 0) {
    graceMs = 0
    launch()
  }
}
```
