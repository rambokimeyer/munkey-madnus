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
| Spawn point | Where the player starts and respawns: the `P` tile. |
| Respawn | Putting the player back at the spawn point after a death. |
| Frozen | The player takes no input and doesn't move: while dead and after winning. |
| Stomp | Landing on a blob from above, which defeats it. See CMB-001. |
| Blob | The purple walking enemy. See `enemies/blob.md`. |
| Banana | The collectible. See `items.md`. |
| Goal flag | Touching it completes the level. |
| One-way platform | A tile that's solid only from above (`=`). |
| Pit | A gap in the floor that drops out of the level. |
| Known issue | Behavior the code has today that may be a bug; listed in a doc but not a rule. |
| Rule | A numbered behavior in `docs/`, e.g. `MOV-004`. |
| Spec | A proposed change in `specs/`. Not true until implemented. |
