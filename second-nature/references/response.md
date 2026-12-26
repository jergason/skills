# Response

The gap between thumb and screen is where trust is won or lost.

## Answer on the next frame

The game feels like part of your hand.

Read input at the start of the frame, apply it in the same frame, and draw something changed at once: pose, dust, sound.

- **Start with** Under 100 ms from press to visible change, under 50 ms for action games
- **Take care** Measure with a phone camera at 240 fps. Guessing is unreliable.
- **Effort** an afternoon

## Fixed-step simulation

The jump is the same height on every machine.

Run physics in fixed steps with an accumulator. Draw between steps with interpolation.

- **Start with** 60 steps a second, 120 for very fast games
- **Take care** Cap the catch-up steps, or one slow frame causes a spiral of slow frames.
- **Effort** an afternoon

## Steady frames over pretty frames

Timing you learned yesterday still works today.

Set a frame budget and keep to it. Cut effects before you cut frame rate. Watch the slowest 1% of frames, not the average.

- **Start with** 16.7 ms a frame at 60 fps
- **Take care** A steady 30 beats a rate that jumps between 40 and 60.
- **Effort** a real system

## Anticipate on enemies, not on the player

Your moves start now. Theirs give you warning.

Put wind-up frames on enemy attacks. For the player, start the effect at once and put the weight in the follow-through.

- **Start with** Player startup 0 to 5 frames, enemy startup 20 or more
- **Take care** If a player move must be slow, show and sound the wind-up from frame one.
- **Effort** minutes

## Never eat an input

Every press gets an answer, even if the answer is no.

If an action is not possible, play a short refusal: a click, a shake of the icon, an empty-gun sound.

- **Start with** Under 100 ms, quiet
- **Take care** Vary or limit it so mashing does not become noise.
- **Effort** minutes

## Shaped stick response

Small tilts are precise and big tilts are fast.

Use a round dead zone on the whole stick, rescale the rest from 0 to 1, then apply a curve.

- **Start with** Dead zone 0.15 to 0.25, curve power 1.5 to 2
- **Take care** Dead zones per axis make diagonals sticky.
- **Effort** minutes

## Newest direction wins

Rolling from left to right never leaves you standing still.

When opposite keys are both down, follow the most recent press. Go back to the first if the second is released.

- **Start with** No delay
- **Take care** Some competitive games restrict this. Check the rules for your scene.
- **Effort** minutes

## Hold to repeat

Holding a direction moves once, pauses, then runs.

Move on press. Wait, then repeat quickly. Use the same rule in menus.

- **Start with** 170 ms delay, then every 50 ms
- **Take care** Let expert players tune both numbers.
- **Effort** minutes

## Late sampling for aim

Looking around feels direct.

Apply mouse look as late as possible before drawing. Never smooth mouse input by default.

- **Start with** No smoothing, no acceleration by default
- **Take care** Frame-rate dependent sensitivity is a common bug. Mouse movement must not be multiplied by delta time.
- **Effort** an afternoon

## Few verbs, deep use

You learn the controls in a minute and explore them for years.

List every action. Merge or cut until each button has one clear job, then make each action useful in several ways.

- **Start with** 2 to 4 core verbs
- **Take care** Context-sensitive buttons save space but cause wrong actions when contexts overlap.
- **Effort** a real system
