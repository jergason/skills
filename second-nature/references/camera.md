# Camera

The best camera is one nobody mentions.

## Look ahead

You see more of where you are going than where you have been.

Offset the target in the direction the player faces or moves. Change sides slowly.

- **Start with** 10 to 20% of screen width, shift over 0.5 to 1 s
- **Take care** Wait before switching sides, or quick turns make players sick.
- **Effort** minutes

## Dead zone

Small steps do not move the world.

Let the player move freely inside a box. Move the camera only when they push its edge.

- **Start with** 15 to 25% of the screen in each direction
- **Take care** Combine with look ahead, or the player ends up at the edge of the view.
- **Effort** minutes

## Platform snap

Jumping does not bob the whole screen.

Follow the vertical position only when the player lands, or leaves the safe band.

- **Start with** Ease to the new height in 0.2 to 0.4 s
- **Take care** Follow at once when the player falls fast.
- **Effort** an afternoon

## Frame-rate-safe smoothing

The camera glides the same way on every machine.

Use 1 - exp(-k * dt) as the blend factor, or a critically damped spring. Never use a bare lerp with a fixed number.

- **Start with** k of 5 to 12
- **Take care** Update the camera after the player moves, or the player jitters.
- **Effort** minutes

## Frame the threat

Everything that can hurt you is in view.

Move the camera target towards the weighted middle of the player and important enemies. Zoom out to fit.

- **Start with** Player weighs at least 60%
- **Take care** Limit the zoom so the player never gets tiny.
- **Effort** an afternoon

## Camera zones

Each room is composed on purpose.

Place invisible areas that set bounds, zoom and offset. Blend between them.

- **Start with** 0.4 to 0.8 s blend
- **Take care** Never blend during a hard jump.
- **Effort** an afternoon

## Reveal shots

You see the goal before you walk towards it.

On entering a space, ease the camera to the point of interest, hold, and return. Or place the entrance so the view does it for you.

- **Start with** 1.5 to 3 s, skippable
- **Take care** Play it once, not on every retry.
- **Effort** an afternoon

## Speed changes the lens

Fast feels fast.

Widen the field of view with speed. Pull the camera back slightly on boosts and add streaks at the edges.

- **Start with** Up to 10 to 15 degrees wider
- **Take care** Let players switch it off. Changing the lens causes motion sickness for some.
- **Effort** minutes
