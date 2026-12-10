---
name: record-walkthrough
description: Record a live browser walkthrough or demo as an MP4 with visible clicks and shortcuts to show a QA pass, or side-by-side before/after comparisons.
---

# Record walkthrough

Follow the supplied steps with the caller's browser recorder or the [Playwright recipe](references/record-and-render.md).

- Finish sign-in before recording. Use demo text. Frame the control and its result so both are readable at playback size.
- Use the recorder's interaction cues or install [capture-cues.js](scripts/capture-cues.js) at document start in every frame. Pause on meaningful hovers, show the actual keypress and native focus outline, and hold the result for a second.
- For comparisons, put Before on the left. Match the viewport, crop, starting data and scroll position. Use separate sessions for writes. Start each action together and preserve each build's response time. If one side can't proceed, hold its last observed state.
- Play the MP4 at the intended size. Check that the input cue and its result are readable, then return the video.
