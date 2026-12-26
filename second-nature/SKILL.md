---
name: second-nature
description: Review and tune game feel with Second Nature. Use when building or polishing a game’s controls, movement, hit feedback, camera or combat, or adding game accessibility options such as control remapping and hold-to-toggle.
---

# Second Nature

Name the feeling the game wants in one sentence. Pick an action the player repeats often and follow it from input to visible or audible feedback. Check the engine's update order and time step, the controller, camera, damage, audio and level data that affect it. For a new game, try the action in a simple test room first.

## Find the pattern

For a specific problem, read just the relevant sections. If jumps get dropped **after leaving a ledge**, check coyote time. If they get dropped **before landing**, check jump buffering.

- [Response](references/response.md), [Forgiveness](references/forgiveness.md) and [Movement](references/movement.md) cover input timing, near misses and control.
- [Impact](references/impact.md), [Animation](references/animation.md) and [Sound](references/sound.md) cover what the player sees, hears and feels on contact.
- [Camera](references/camera.md) and [Fair fights](references/fair-fights.md) cover framing, threat cues and combat.
- [Teaching](references/teaching.md), [Mastery](references/mastery.md) and [Reward](references/reward.md) cover learning, retries and progression.
- [Interface](references/interface.md) and [Everyone can play](references/everyone-can-play.md) cover readability, menus and accessibility.
- [Making it good](references/making-it-good.md) covers playtesting and tuning.

## Review

Check the requested patterns, or all 139 for a full review. Mark each **present**, **partly present**, **missing** or **not suitable**. Cite `file:line` for the behavior or the place the missing rule would run. Flag gaps in the evidence. Group irrelevant patterns by reason.

For a full review, rank the five changes most likely to improve repeated actions. Prioritize response, forgiveness and movement before effects. Give each proposal a starting value and a concrete playtest. Keep a review read-only. Agree on the scope before a large change.

## Tune and playtest

Implement one pattern at a time. Keep the switches and values in one tuning file with units in the value names, such as `jumpBufferMs`. Treat the guide's values as starting points. Change jump reach and level geometry separately.

**Make comparison easy.** Put an on/off switch in the code you deliver. For a standalone function, a module constant can select the old or new calculation without changing the signature. Check that switching it off restores the original behavior.

Use elapsed time for timing windows. Check at 30, 60 and 144 fps. Test just inside and outside each window, after pause and death, and with the button already released. Verify that each buffered press is consumed only once.

Let players turn shake, flash and vibration down to zero. Keep hidden assists out of ranked play and disclose odds when real money is involved.

Report what you verified. Name the switch and ask the player to try the same action with it off and on. Tell them which value to adjust and in which direction if it feels wrong.

Adapted from Sunil Pai's [Second Nature](https://secondnature.sunilpai.dev/#agents). The [original guide](https://github.com/threepointone/second-nature/blob/9535fcbefce539eb3ad5c987b09b485629701bfc/skills/second-nature/SKILL.md) is [MIT licensed](LICENSE).
