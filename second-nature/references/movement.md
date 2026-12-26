# Movement

Moving should be fun in an empty room, before any level exists.

## Jump from height and time, not gravity

You tune the jump you want and the maths follows.

Choose the height h and the time to the top t. Then gravity = 2h / t² and launch speed = 2h / t. Expose h and t to designers.

- **Start with** Height 2.5 to 4 character heights, 0.30 to 0.45 s to the top
- **Take care** Recalculate when you change either one. Hand-edited gravity drifts away from your level sizes.
- **Effort** minutes

## Variable jump height

A tap hops and a hold leaps, so one button has range.

When jump is released while still rising, multiply upward speed by a cut factor, or use higher gravity while the button is up.

- **Start with** Cut to 40 to 50% of upward speed
- **Take care** Guarantee a minimum hop, or fast taps feel ignored.
- **Effort** minutes

## Faster fall than rise

Jumps feel weighty and precise, not floaty.

Multiply gravity while moving down. Cap the fall speed.

- **Start with** 1.5 to 2.2 times gravity when falling, with a fall cap
- **Take care** Floaty is right for some games. Decide it, do not inherit it from engine defaults.
- **Effort** minutes

## Hang time at the top

A beat of extra air at the peak lets you choose where to land.

While vertical speed is near zero and jump is held, scale gravity down.

- **Start with** Half gravity while under 15% of launch speed
- **Take care** Only when the button is held, so short hops stay crisp.
- **Effort** minutes

## Quick start, quicker stop

The character reacts at once but still has weight.

Move speed towards its target with separate rates for speeding up, slowing down and turning round. Make turning the fastest.

- **Start with** 0.05 to 0.12 s to full speed, 0.04 to 0.08 s to stop, turning at twice the rate
- **Take care** Ice and heavy vehicles break this on purpose. Everything else should not feel like ice.
- **Effort** minutes

## Air control

You can correct a jump you have already made.

Use a share of ground acceleration in the air. Do not apply ground friction there.

- **Start with** 60 to 100% of ground control
- **Take care** Low air control is a valid style if levels and enemies are built around it.
- **Effort** minutes

## Speed that carries over

Speed you earned stays with you through jumps, slopes and landings.

Keep speed above the run cap and let it decay slowly instead of clamping it. Turn slope descent into speed.

- **Start with** Decay extra speed over 0.5 to 1.5 s
- **Take care** Test every level at the highest speed a skilled player can reach.
- **Effort** an afternoon

## A burst move

A dash, roll or slide gives an instant answer to danger.

Set a fixed speed for a fixed time, ignore gravity, then hand back control with some speed left. Refill on the ground.

- **Start with** 0.12 to 0.2 s, 3 to 4 times run speed, 40 to 60 ms of freeze or wind-up at most
- **Take care** A long cooldown makes players wait instead of play.
- **Effort** an afternoon

## Early exits

You can cut the end of one move with the start of another.

Mark each animation with startup, active and recovery parts. Let recovery be cancelled by movement, dash or jump.

- **Start with** Open the cancel window right after the active frames
- **Take care** Leave a few heavy moves uncancellable so commitment means something.
- **Effort** an afternoon

## Snap to slopes and steps

Running down a hill does not turn into a string of tiny falls.

When grounded last frame and not jumping, probe down and stick to the ground. Step up small ledges automatically.

- **Start with** Step up to 25% of body height
- **Take care** Release the snap on jumps and at ramps meant to launch the player.
- **Effort** an afternoon

## Moves that chain

Skills link into a flow that you invent yourself.

Let the end state of each move be a good start state for another. Reward landing one out of the last.

- **Start with** Aim for every move to link into at least two others
- **Take care** Check for one chain that beats everything else, and give it a cost.
- **Effort** a real system

## Distinct surfaces

Ground, ice, mud and water feel different in the hands.

Give each surface its own acceleration, friction, sound and particles. Change them all together.

- **Start with** Change friction by at least a factor of two, or players will not notice
- **Take care** Use slippery ground sparingly. It takes control away.
- **Effort** an afternoon
