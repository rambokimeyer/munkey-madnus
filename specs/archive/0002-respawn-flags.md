# 0002: Respawn flags

- **Status:** implemented
- **Created:** 2026-12-19
- **Affects docs:** docs/world/levels.md (LVL-001, LVL-003, LVL-007 changed, new LVL-008…LVL-011);
  docs/player/death-and-respawn.md (DTH-004 changed); docs/feedback.md (new FX-010);
  docs/glossary.md
- **Supersedes / superseded by:** — (depends on spec 0001 for falls)

## Problem
Falling into a pit late in the level sends the monkey all the way back to the start. The player
wants the monkey to come back out next to the pit it fell into, using respawn point flags.

## Proposal
- A **respawn flag** is placed with `C` in the level map. It's drawn 16 × 32 px like the goal
  flag but on a thinner pole with a grey pennant, standing on the bottom of its tile, centered.
- Touching a respawn flag (its whole image is the hitbox) makes it the **respawn point**: the
  pennant turns green and waves up once (FX-010). Touching an already active flag does nothing.
- Only one flag is active: the last one touched, even if it's behind the player.
- After a fall (spec 0001, HLT-005) the player reappears standing on the bottom of the active
  flag's tile, centered, facing right. With no flag touched yet, it's the spawn point.
- A level restart (death, R or from the title) clears the active flag back to the spawn point.
- Flags don't stop the player, blobs or anything else.

### Level 1 placement
One flag on the floor just before each pit, so the player comes back out right where they
fell in: columns 16, 33, 59 and 89 of row 19 (on the main floor, 2 tiles before each pit).

## Doc changes
| Rule | Change | New text |
|---|---|---|
| LVL-001 | change | Map table gets a row: `C` = Respawn flag (LVL-008). |
| LVL-003 | change | The player starts standing on the bottom of the `P` tile, horizontally centered. Respawning after a fall uses the respawn point (LVL-010). |
| LVL-008 | add | **Respawn flag.** 16 × 32 px, standing on the bottom of the `C` tile, centered. Its hitbox is the whole image. Grey pennant until touched. |
| LVL-009 | add | **Touching a respawn flag** makes it the respawn point and turns its pennant green (FX-010). Only the last flag touched is active; touching the active one does nothing. |
| LVL-010 | add | **Respawn point.** The active respawn flag's tile, or the spawn point if none has been touched since the level started. |
| LVL-011 | add | **Flags reset on restart.** A level restart makes the spawn point the respawn point again. |
| LVL-007 | change | Level 1 description adds: 4 respawn flags at columns 16, 33, 59 and 89, each 2 tiles before a pit. |
| DTH-004 | change | Respawn: the player reappears at the respawn point (LVL-010), standing still, facing right, with no coyote time or buffered jump. |
| FX-010 | add | **Respawn flag activated.** The pennant turns green and scales to 1.4× height and back over 200 ms. |

Glossary: add **Respawn flag** (a `C` tile; touching it sets the respawn point) and **Respawn
point** (where a fall puts the player back). Update **Respawn** to "at the respawn point".

## Tuning constants
None new; sizes are hardcoded in `BootScene.ts` and `GameScene.ts` like the goal flag.

## Open questions
- [x] 1. **Placement:** one flag right before each of the 4 pits. Alternative: fewer flags spread
      along the level (more like checkpoints in other games).
- [x] 2. **Going back:** touching an earlier flag makes it active again. Alternative: only flags
      further right than the active one count.

## Alternatives considered
- **No flags; come back on the last solid ground you stood on** automatically. Matches "come out
  where you fell in" exactly, but the player asked for flags, and automatic spots can land you
  next to a blob or on a moving edge.

## Decisions
- 2026-12-19: Accepted as written, with every open question answered as proposed (player: "lets implement these changes").
- 2026-12-19: Respawn point flags, so a pit puts you back near where you fell in (player).

## Implementation notes
- `BootScene.ts`: textures `checkpoint` and `checkpoint-on`.
- `GameScene.ts`: parse `C` in `buildLevel`, static group + overlap, `respawnPoint` field set
  from `spawn` in `create()`; `fall()` respawns there.
- `src/levels/level1.ts`: add the 4 `C` tiles and the legend line.

## Acceptance criteria
Manual checks with Playwright through `window.game`:
- [x] LVL-008: Level 1 shows 4 grey flags at columns 16, 33, 59, 89.
- [x] LVL-009: touching a flag turns it green; touching a second makes only that one active.
- [x] LVL-010 / DTH-004: falling into the pit after a touched flag puts the player at that flag.
- [x] LVL-010: falling before touching any flag puts the player at the spawn point.
- [x] LVL-011: after R, falling puts the player at the spawn point.
