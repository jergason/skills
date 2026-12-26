# Animation

Simple shapes that move well beat detailed art that does not.

## Squash and stretch

A plain box starts to feel alive.

Scale the drawing, not the collision box. Stretch on take-off and squash on landing. Keep the area roughly constant. Return with a spring.

- **Start with** Up to 20 to 30%, back in 0.1 to 0.2 s
- **Take care** Scale from the feet, or the character sinks into the floor.
- **Effort** minutes

## Follow-through

Hair, capes and tails finish the movement after the body stops.

Make a short chain of points. Each one lags towards the one before it, with a little gravity.

- **Start with** 3 to 6 points, 20 to 40% catch-up a frame
- **Take care** Reset the chain on teleport and respawn.
- **Effort** an afternoon

## Ease everything

Things arrive like objects, not like numbers changing.

Replace linear movement with a curve. Ease out for things arriving, ease in for things leaving, a slight overshoot for celebration.

- **Start with** 150 to 300 ms
- **Take care** Do not ease the player's core movement so far that it feels late.
- **Effort** minutes

## Lean and tilt

Speed shows in the body.

Rotate the character slightly towards its acceleration.

- **Start with** 3 to 10 degrees
- **Take care** Ease back to upright, never snap.
- **Effort** minutes

## Strong key poses

You can read the action in one frame.

Draw the important pose first and hold it longest. Skip in-betweens on attacks.

- **Start with** Hold the contact pose for 3 to 6 frames
- **Take care** Test the poses as solid black shapes.
- **Effort** an afternoon

## Idle life

The character seems to exist without you.

Add a breathing loop. After a while, add a small joke or a glance around.

- **Start with** Breathing always, extra idle after 5 to 10 s
- **Take care** Cancel it instantly on any input.
- **Effort** minutes

## Eyes that notice

Looking at something tells you it matters.

Turn the head or eyes towards nearby items, enemies and exits.

- **Start with** Within 3 to 6 body lengths
- **Take care** Limit neck angles, and pick one target at a time.
- **Effort** an afternoon

## Landings and turns that cost dust

The ground answers your feet.

Puff dust on take-off, landing, hard turns and dash starts. Scale it with fall speed.

- **Start with** 3 to 8 particles, 0.3 s
- **Take care** Match the surface: splash, snow, leaves.
- **Effort** minutes

## Movement in the still parts

The world breathes.

Sway the grass, drift the clouds, flicker the lamps. Let plants bend as the player passes.

- **Start with** Slow, low contrast, out of step with each other
- **Take care** Background motion must never compete with threats.
- **Effort** an afternoon
