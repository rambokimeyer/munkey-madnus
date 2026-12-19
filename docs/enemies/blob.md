# Blob (enemy)

Rule prefix: `ENM`
Code: `src/scenes/GameScene.ts` (`buildLevel`, `updateEnemies`), constant `ENEMY_SPEED` in `src/config.ts`

## Intent
The basic walking hazard: slow, predictable, and stays on its own patch of ground.

## Rules

### ENM-001: Appearance and hitbox
A purple blob, drawn 14 × 12 px, with a 12 × 10 px hitbox. It's placed with `E` in the level map,
standing on the bottom of that tile.

### ENM-002: Patrol
A blob walks at a constant `ENEMY_SPEED` (40 px/s), starting to the left. It faces the way
it's walking. Gravity applies to it.

### ENM-003: Turning at walls
A blob turns around when it walks into a solid tile. The level's edges don't stop blobs (PHY-006).

### ENM-004: Turning at ledges
A grounded blob turns around when the tile just ahead of it at foot level (2 px ahead, 2 px
below) isn't solid ground or a one-way platform. Blobs never walk off ledges.

### ENM-005: Blobs ignore each other
Blobs pass through each other.

### ENM-006: Interaction with the player
See [../combat.md](../combat.md): a stomp defeats the blob and drops a half heart (ITM-006);
any other touch hurts the player (HLT-002).

### ENM-007: Blobs persist
Defeated blobs stay gone until the level restarts (a death, R or from the title screen). Falls
don't bring them back (DTH-005).

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `ENEMY_SPEED` | 40 | px/s | `config.ts` |
| Hitbox | 12 × 10 | px | hardcoded, `GameScene.ts` |
