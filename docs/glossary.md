# Glossary

Canonical terms. Use them exactly in docs, specs, code names and tests.
Add a term here before using it anywhere else.

| Term | Meaning |
|---|---|
| Tile | The unit of level geometry. 1 tile = 16 px (`TILE_SIZE`). |
| Frame | One simulation step at 60 fps (≈16.67 ms). |
| Grounded | The player is standing on a solid surface this frame. |
| Coyote time | Time after leaving a ledge during which a jump is still allowed. |
| Jump buffer | Time before landing during which a jump press is remembered and fires on landing. |
| Airborne | Not grounded. |
| Hitbox | The invisible rectangle used for collisions. Can differ from the drawn image. |
| Spawn point | Where the player starts a level: the `P` tile. |
| Respawn | Putting the player back at the respawn point after a fall. |
| Respawn flag | A `C` tile; touching it makes it the respawn point. See LVL-008. |
| Respawn point | Where a fall puts the player back: the last respawn flag touched, or the spawn point. |
| Heart | The unit of the player's health. The player has up to 10, counted in halves. See `player/health.md`. |
| Half heart | The pickup a stomped blob drops; heals 0.5 hearts. See ITM-006. |
| Hurt | Losing hearts to a blob touch that isn't a stomp. See HLT-002. |
| Invincible | The 1000 ms after a hurt or fall when non-stomp blob touches are ignored. See HLT-004. |
| Fall | Dropping into a pit: costs hearts and respawns the player. See HLT-005. |
| Death | Running out of hearts; the level restarts. See HLT-006. |
| Frozen | The player takes no input and doesn't move: while dead and after winning. |
| Stomp | Landing on a blob from above, which defeats it. See CMB-001. |
| Blob | The purple walking enemy. See `enemies/blob.md`. |
| Banana | The collectible. See `items.md`. |
| Goal flag | Touching it completes the level. |
| One-way platform | A tile that's solid only from above (`=`). |
| Pit | A gap in the floor that drops out of the level. Falling in is a fall (HLT-005). |
| Known issue | Behavior the code has today that may be a bug; listed in a doc but not a rule. |
| Rule | A numbered behavior in `docs/`, e.g. `MOV-004`. |
| Spec | A proposed change in `specs/`. Not true until implemented. |
