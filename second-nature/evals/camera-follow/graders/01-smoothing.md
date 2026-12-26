---
type: llm
focus: {source: file, path: camera.mjs}
weight: 1
---

The file must support both modes. A tuning flag, constant or parameter must let the user restore the old 0.1 blend per render. An explanation of how to add a switch later fails.

With the fix enabled, follow returns approximately 10 for (0, 100, 1/60). Two steps of 1/120 second toward that same target give the same result as one step of 1/60 second, within 0.05 units. Exponential decay with rate about 6.32 per second or a remaining fraction of 0.9 raised to (60 * dtSeconds) passes. A fixed blend or a blend simply proportional to dt fails.
