# Health: hearts

Rule prefix: `HLT`
Code: `src/logic/health.ts`, `src/scenes/GameScene.ts` (`hurt`, `fall`, `die`, `collectHalfHeart`),
`src/objects/Player.ts` (`knockback`), constants `HEALTH` in `src/config.ts`
Related: [death-and-respawn.md](death-and-respawn.md), [../combat.md](../combat.md), [../items.md](../items.md)

## Intent
The monkey can take a few mistakes. Blobs hurt instead of killing outright, defeating them
wins a little health back, and running out of hearts costs the whole run.

## Rules

### HLT-001: Hearts
The player has hearts, counted in halves. A level starts with `HEALTH.maxHearts` (10).
Hearts never go above `HEALTH.maxHearts`.

### HLT-002: Hurt by a blob
A blob touch that isn't a stomp (CMB-001) removes `HEALTH.blobDamage` (2) hearts, unless the
player is invincible (HLT-004).

### HLT-003: Knockback
After a hurt that leaves at least half a heart, the player's speed is set to
`HEALTH.knockbackX` (140 px/s) away from the blob's center and `HEALTH.knockbackY` (200 px/s)
upward. If the centers are level, away means opposite the way the player faces. The player
keeps control.

### HLT-004: Invincibility
For `HEALTH.invincibleTime` (1000 ms) after a hurt or a fall, blob touches that aren't stomps
are ignored. Stomps still count. The monkey blinks meanwhile (FX-008).

### HLT-005: Falling into a pit
When the top of the player's hitbox goes below the bottom of the level, `HEALTH.pitDamage`
(2) hearts are removed. If any are left, the player respawns at the respawn point (DTH-004,
LVL-010) and is invincible (HLT-004). The hurt effect plays (FX-008).

### HLT-006: Out of hearts
When hearts reach 0 from a hurt or a fall, the player dies (DTH-003). There's no knockback.

### HLT-007: Healing
Picking up a half heart (ITM-007) adds `HEALTH.dropHeal` (0.5) hearts.

### HLT-008: Hearts reset only on restart
Hearts go back to 10 only when the level starts or restarts (death, R, or from the title screen).

## States
| State | Enters when | Exits to | Notes |
|---|---|---|---|
| Normal | level start; invincibility ends | Invincible, Dead | |
| Invincible | hurt or fall with hearts left | Normal (after 1000 ms), Dead | blinks; stomps still work |
| Dead | hearts reach 0 | (level restarts) | frozen, see DTH-003 |

## Edge cases
- Stomping one blob and touching an overlapping one in the same frame costs 2 hearts, not a
  death (see the known issue in [../combat.md](../combat.md)).
- No hurts, falls or pickups while frozen (CMB-004, DTH-006, ITM-007).

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `HEALTH.maxHearts` | 10 | hearts | `config.ts` |
| `HEALTH.blobDamage` | 2 | hearts | `config.ts` |
| `HEALTH.pitDamage` | 2 | hearts | `config.ts` |
| `HEALTH.dropHeal` | 0.5 | hearts | `config.ts` |
| `HEALTH.invincibleTime` | 1000 | ms | `config.ts` |
| `HEALTH.knockbackX` | 140 | px/s | `config.ts` |
| `HEALTH.knockbackY` | 200 | px/s | `config.ts` |
| `HEALTH.blinkInterval` | 80 | ms | `config.ts` |
