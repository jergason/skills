---
tags: [second-nature, camera]
max_turns: 10
timeout_seconds: 180
allowed_tools: [Skill, Read, Write]
---

The follow camera in my game feels right at 60 fps but much too stiff at 144. It runs once per render after the character moves. The entire camera code is `x += (playerX - x) * 0.1`.

Write the replacement in `camera.mjs`. Export a pure function `follow(x, playerX, dtSeconds)` that returns the new x. Keep the feel at 60 and tell me how to playtest the change.
