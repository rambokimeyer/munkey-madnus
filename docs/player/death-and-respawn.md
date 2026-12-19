# Death and respawn

Rule prefix: `DTH`
Code: `src/scenes/GameScene.ts` (`die`, `update`), `src/objects/Player.ts` (`respawn`)

## Intent
Dying is quick and cheap: a short, punchy beat, then straight back to the start.

## Rules

### DTH-001: One hit
The player has no health. Touching a blob in any way that isn't a stomp kills the player
(see [../combat.md](../combat.md)).

### DTH-002: Falling out of the level
The player dies when the top of their hitbox goes below the bottom of the level, which means
falling into a pit.

### DTH-003: Death sequence
On death the player is frozen (MOV-013) and hidden, the camera shakes and flashes red
(see [../feedback.md](../feedback.md), FX-006). After 600 ms the player respawns.

### DTH-004: Respawn
The player reappears at the spawn point (`P` in the level map), standing still, facing right,
with no coyote time or buffered jump.

### DTH-005: The world doesn't reset on death
After a respawn, collected bananas stay collected and the count is kept; stomped blobs stay
gone; surviving blobs carry on where they are.

### DTH-006: No death while dead or after winning
A death can't start while the player is already dead or frozen after winning. Falling below the
level after winning doesn't kill the player.

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| Respawn delay | 600 | ms | hardcoded, `GameScene.ts` |
