---
name: browser-walkthrough
description: Record a real browser flow as a walkthrough video, or turn before and after browser takes into a synchronized side-by-side MP4. Use when someone asks to film a repro, show a UI change in motion, or capture clicks and keyboard interactions for a demo.
---

# Browser walkthrough

Use the steps and builds supplied by the caller. Deliver a playable video of what the browser showed. If the caller already has footage, start with the edit.

## Set up the shot

- Pick the moment the viewer needs to see. For a shortcut fix, that might be the key going down, the focused control, and the result that stays on screen afterward. Give each a beat.
- For a comparison, put Before on the left and After on the right. Match the starting data, viewport, zoom, scroll position, theme and input method. Use separate sessions and equivalent fixtures if the flow writes data.
- Frame the control and its result together. At the size someone will play the MP4 in a PR, can they still read the field? Crop both takes equally if needed. Preserve a desktop breakpoint when it matters to the change.
- Finish sign-in and setup before rolling. Use public demo text in visible fields. A key overlay can omit typed characters while the recording still captures the field itself.

## Record the interaction

Use the browser recorder available to the caller. To get the bundled interaction cues, run [capture-cues.js](scripts/capture-cues.js) at document start, including after navigation and in child frames. If the recorder has its own equivalent cues, use those. For a complete local workflow, follow the [Playwright and HyperFrames recipe](references/record-and-render.md). For a single build, shoot one full-width take.

- Give the viewer a chance to follow the pointer to the target. Hold for the app’s hover treatment or tooltip, then click. The arrow tip tracks the real pointer and an amber ring marks contact.
- Show navigation keys and chords as a row of keycaps. Type demo text at reading speed so the viewer can follow the field itself. Tab through the actual focus order. Two amber corners sit outside the focused control, leaving its native outline visible.
- Start corresponding actions together and hold until the slower side settles. A missing control or an unchanged result can be the point of the shot. Keep that pane on its observed state while the other advances. Preserve elapsed time when the change is about latency.
- Leave roughly a second after an important state lands. Trim setup and dead time. Use a steady frame by default. If a detail needs magnification, use the same crop on both sides and let it settle before the action.

## Check the export

Inspect decoded frames at rest, during a click or shortcut, and on the final result. Then check the transition in motion at the intended playback size. Look for a marker under the wrong control, an overlay covering the difference, tiny text, a black pane, or an early cut. Fix the shot or edit and re-render when one of these obscures the action.

Save the MP4 to the caller’s output directory and return its path or a link. Mention any timing edit or missing cue that affects how to read the comparison. With existing footage, use cues supported by visible actions or a timestamped event trace. If an essential click or keystroke was never captured, record that beat again when the build is available.
