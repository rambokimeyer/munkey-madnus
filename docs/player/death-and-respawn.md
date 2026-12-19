# Death and respawn

Rule prefix: `DTH`
Code: `src/scenes/GameScene.ts` (`die`, `fall`, `update`), `src/objects/Player.ts` (`respawn`)
Related: [health.md](health.md)

## Intent
Dying means running out of hearts (HLT-006): a short, punchy beat, then the level starts over.
Falling into a pit isn't a death unless it empties the hearts; it costs hearts and puts the
player back near the pit.

## Rules

### ~~DTH-001: One hit~~ (removed by spec 0001; see HLT-002, HLT-006)

### ~~DTH-002: Falling out of the level~~ (removed by spec 0001; see HLT-005)

### DTH-003: Death sequence
On death the player is frozen (MOV-013) and hidden, the camera shakes and flashes red
(see [../feedback.md](../feedback.md), FX-006). After 600 ms the level restarts from scratch
(GAME-001).

### DTH-004: Respawn
After a fall (HLT-005) the player reappears at the respawn point (LVL-010), standing still,
facing right, with no coyote time or buffered jump. Hearts are kept.

### DTH-005: The world doesn't reset on a fall
After a fall respawn, collected bananas stay collected and the count is kept; stomped blobs stay
gone; surviving blobs carry on where they are; half hearts stay where they are. A death resets
everything (DTH-003).

### DTH-006: No death while dead or after winning
A death or fall can't start while the player is already dead or frozen after winning. Falling
below the level after winning costs nothing.

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| Respawn delay | 600 | ms | hardcoded, `GameScene.ts` |
