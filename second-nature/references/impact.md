# Impact

Make every contact say how hard it was.

## Hit stop

Both fighters freeze for an instant and the blow feels solid.

On contact, pause attacker and target. Keep particles, camera and sound running. Scale the length with damage.

- **Start with** Light 2 to 4 frames, medium 5 to 8, heavy 9 to 14 at 60 fps
- **Take care** For fast weapons that hit many times a second, keep it at 1 to 2 frames or drop it.
- **Effort** minutes

## Trauma-based screen shake

The camera kicks for big events and calms down fast.

Keep a trauma value from 0 to 1. Events add to it and it drains over time. Offset the camera by trauma squared times smooth noise, with a little rotation.

- **Start with** Add 0.2 to 0.5 an event, drain 1 to 2 a second, up to 2% of screen width and 1 to 2 degrees
- **Take care** Offer a slider down to zero. Shake makes some players ill.
- **Effort** minutes

## Hit flash

You see exactly what you hit.

Draw the target in solid white or a bright tint for a few frames.

- **Start with** 2 to 5 frames
- **Take care** Keep it to the object. Full-screen flashes can trigger seizures.
- **Effort** minutes

## Knockback and recoil

Force goes somewhere.

Push the target away from the blow with speed that decays quickly. Push the shooter back a little too.

- **Start with** Target slides 0.5 to 1 body width in 0.15 s, shooter 1 to 3 px
- **Take care** Do not let recoil push players off ledges unless that is the point.
- **Effort** minutes

## Directional particles

Sparks and dust show where the force went.

Emit from the contact point, mostly along the direction of the hit. Start fast, slow down hard, shrink to nothing.

- **Start with** 6 to 20 particles, 0.2 to 0.5 s
- **Take care** If particles hide the next threat, use fewer or draw them behind the characters.
- **Effort** minutes

## Muzzle flash and big bullets

Shots feel strong and easy to follow.

Make the first frame of a shot a large bright shape. Draw bullets bigger than realism suggests. Move the gun back and return it.

- **Start with** 1 to 2 frames of flash, bullets 1.5 to 2 times larger than feels right on paper
- **Take care** Enemy bullets need a different colour from yours.
- **Effort** minutes

## Slow motion on the decisive moment

The game stops to admire what you did.

Drop time scale on a final kill, a perfect dodge or a last goal, then ease back. Lower the pitch of the sound with it.

- **Start with** 20 to 40% speed for 0.3 to 0.8 s
- **Take care** Save it for rare moments. It wears out fast.
- **Effort** minutes

## Marks that stay

The room shows the fight you just had.

Leave debris, scorch marks, shells and fallen enemies. Draw them into a background layer so they cost almost nothing.

- **Start with** Keep the last 200 or more, fade the oldest
- **Take care** Lower their contrast so they never look like threats.
- **Effort** an afternoon

## Deaths worth more than hits

The last hit is clearly the last one.

Give a kill its own sound, a longer freeze, more particles and a stronger push than a normal hit.

- **Start with** Twice the hit stop of a normal hit
- **Take care** Keep it short enough not to interrupt the next attack.
- **Effort** minutes

## Layered effects on one event

One event is answered by eye, ear and hand together.

For each main action, list what happens in motion, light, sound, camera and vibration. Start them on the same frame.

- **Start with** 3 to 5 layers for main actions, 1 for minor ones
- **Take care** Rank your events first. If everything is loud, nothing is.
- **Effort** an afternoon
