# Combat: stomping and contact

Rule prefix: `CMB`
Code: `src/scenes/GameScene.ts` (`hitEnemy`), `src/objects/Player.ts` (`bounce`)

## Intent
Classic platformer combat: land on an enemy to defeat it; touch it any other way and you get hurt.
Stomp detection is generous so a stomp that looks right counts.

## Rules

### CMB-001: Stomp test
When the player's hitbox touches a blob's hitbox, it's a **stomp** if the player is moving
down **and** either:
- the middle of the player's hitbox is above the top of the blob's hitbox, or
- at the start of this frame the bottom of the player's hitbox was no more than 4 px below the
  top of the blob's hitbox.

Any other touch hurts the player (HLT-002).

### CMB-002: Stomp defeats the blob
A stomped blob stops colliding at once, then squashes flat and fades over 200 ms before
it's removed (FX-005). It drops a half heart (ITM-006).

### CMB-003: Stomp bounce
A stomp sets the player's upward speed to `PLAYER.stompBounce` (260 px/s). If jump is held at
that moment, the bounce behaves like a jump and releasing jump early cuts it (MOV-010).
If jump isn't held, the bounce is already counted as cut. The camera shakes briefly (FX-005).

### CMB-004: Touches don't count while frozen
Blob touches are ignored while the player is frozen (dead, or after winning). Touches that
aren't stomps are also ignored while the player is invincible (HLT-004).

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `PLAYER.stompBounce` | 260 | px/s | `config.ts` |
| Stomp tolerance | 4 | px | hardcoded, `GameScene.ts` |

## Known issues
- **Two blobs at once:** blobs pass through each other (ENM-005), so they can overlap. Landing on
  two overlapping blobs in one frame stomps the first, and the bounce makes the second count
  as a side hit, so the player is hurt (2 hearts) instead of bouncing cleanly. This can happen in Level 1 (the last two blobs, which share a stretch of floor).
  Found by reading the code; not reproduced in the game. Intended or a bug? Needs a decision.
