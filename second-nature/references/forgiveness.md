# Forgiveness

Judge what the player meant, not the exact frame they pressed.

## Coyote time

You can still jump for a moment after running off a ledge, so a slightly late press counts.

Keep a timer that refills while grounded and counts down in the air. Allow a ground jump while it is above zero. Set it to zero the instant a jump starts, or players get a free double jump.

- **Start with** 80 to 120 ms (5 to 7 frames at 60 fps)
- **Take care** Never refill it from walls or ceilings, and do not start it when the player left the ground by jumping.
- **Effort** minutes

## Jump buffering

Pressing jump just before landing still jumps, on the first possible frame.

Store the time of the last jump press. On landing, if the press is recent enough, jump and clear it. If the button is already released, apply the short-hop cut straight away.

- **Start with** 80 to 130 ms
- **Take care** Clear the buffer on death, on pause and in cutscenes, or the character jumps by itself afterwards.
- **Effort** minutes

## Action buffering

Attacks, dashes and reloads pressed during another move come out the moment they are allowed.

Keep one queued action with a timestamp. When the current move reaches its cancel window, run the queued action if it has not expired. The newest press replaces the older one.

- **Start with** 100 to 250 ms, longer for slow weapons
- **Take care** Too long a window feels like the character is acting on old orders.
- **Effort** an afternoon

## Head corner correction

Clipping the edge of a ceiling block slides you around it instead of killing the jump.

When an upward move is blocked, test small sideways offsets. If one is clear, shift the player there and keep the upward speed.

- **Start with** 3 to 5 px at 16 px tiles, about a quarter of the body width
- **Take care** Do it only while rising. Skip it when the player is steering into the block.
- **Effort** an afternoon

## Ledge catch for dashes

A dash that hits the lip of a platform pops you on top.

When a horizontal move is blocked, test small upward offsets. If the space above the lip is clear, lift the player and carry on.

- **Start with** Up to a quarter of the body height
- **Take care** Do not use it on walls the player is meant to cling to.
- **Effort** an afternoon

## Generous wall-jump reach

You can wall jump when you are near the wall, not only touching it.

Probe for walls a few pixels to each side when jump is pressed. Keep a short wall version of coyote time after leaving the wall.

- **Start with** 2 to 5 px of reach, 80 ms of grace
- **Take care** If walls on both sides qualify, pick the one the player is facing away from.
- **Effort** minutes

## Stored platform speed

Jumping off a moving platform keeps its speed, even just after it stops.

Remember the platform velocity for a few frames. Add it to the jump velocity when the player leaves.

- **Start with** Keep it for 5 to 8 frames
- **Take care** Cap the total, or stacked platforms will launch players out of the level.
- **Effort** an afternoon

## Small hurtbox, large pickup box

Near misses miss you, and near pickups reach you.

Make the player hurtbox smaller than the drawing, enemy hit areas slightly larger than theirs, and collectable triggers larger still.

- **Start with** Hurtbox 60 to 80% of the sprite, pickups 130 to 200%
- **Take care** Weak points and enemy attacks should still match what is drawn, or hits look false.
- **Effort** minutes

## Mercy invincibility

After a hit you get a moment to recover instead of losing everything at once.

Ignore damage for a short time after a hit and show it with a blink or tint. Let movement continue.

- **Start with** 0.5 to 1.5 s
- **Take care** Decide whether it lets players run through hazards on purpose. If not, keep it short.
- **Effort** minutes

## Input leniency for special moves

Roughly the right motion gives the right move.

Accept a sequence if its key directions appear in order within a time window. Allow skipped diagonals and extra inputs between them.

- **Start with** 8 to 12 frames between directions
- **Take care** When two moves overlap, give priority to the harder one.
- **Effort** a real system

## Turn grace on grids

Pressing a turn slightly early in a corridor still takes the corner.

Hold the wanted direction and test it at each cell centre. Let the character cut the corner by a few pixels.

- **Start with** Accept the turn within a third of a cell
- **Take care** Drop the wish when the player presses a new direction.
- **Effort** minutes

## Lock delay

A piece that has landed can still slide for a moment.

Start a timer when the piece touches down. Moving or rotating resets it, up to a limit.

- **Start with** 500 ms, about 15 resets
- **Take care** Without a limit on resets, players can stall forever.
- **Effort** an afternoon
