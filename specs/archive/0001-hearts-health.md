# 0001: Hearts health system

- **Status:** implemented
- **Created:** 2026-12-19
- **Affects docs:** new docs/player/health.md (HLT-001…HLT-008); docs/player/death-and-respawn.md
  (DTH-001 removed, DTH-002 removed, DTH-003, DTH-004, DTH-005 changed); docs/combat.md (CMB-001,
  CMB-004 changed); docs/enemies/blob.md (ENM-006 changed); docs/items.md (ITM-004, ITM-005
  changed, new ITM-006…ITM-009); docs/ui.md (UI-005 changed, new UI-007); docs/feedback.md (new
  FX-008, FX-009); docs/game-overview.md (GAME-003 changed); docs/glossary.md; docs/README.md
- **Supersedes / superseded by:** —

## Problem
One touch from a blob sends the monkey back to the start, and dying costs nothing, so there's
no tension and no reason to fight blobs beyond getting past them. The player wants the monkey to
have hearts: it can take a few hits, earns a little health back by defeating blobs, and runs
out after too many mistakes.

## Proposal

### Hearts
- The monkey has **hearts**, counted in halves. It starts each level with `HEALTH.maxHearts`
  (10) hearts, which is also the most it can have.
- A blob touch that isn't a stomp is a **hurt**: it removes `HEALTH.blobDamage` (2) hearts.
- **Falling into a pit** removes `HEALTH.pitDamage` (2) hearts (starting value, see open
  question 2) and the monkey comes back at its respawn point. Today that's the spawn point;
  spec 0002 adds respawn flags so the monkey comes back next to the pit it fell into.
- When hearts reach 0, the monkey **dies**: the existing death sequence plays (frozen, hidden,
  shake, red flash, 600 ms), then the **level restarts from scratch**, as if R was pressed:
  10 hearts, bananas back to 0 and all back in place, all blobs back, no half hearts lying around.

### After a hurt
- **Knockback:** the monkey is pushed away from the blob's center at `HEALTH.knockbackX`
  (140 px/s) horizontally and `HEALTH.knockbackY` (200 px/s) upward (starting value, tune in
  playtest). If centers line up exactly, it's pushed opposite the way it's facing.
- **Invincible:** for `HEALTH.invincibleTime` (1000 ms) after a hurt or a fall, blob touches
  that aren't stomps do nothing. Stomps still work. The monkey blinks while invincible
  (starting value, tune in playtest). Without this, overlapping a blob for a few frames would
  drain every heart at once.
- A hurt doesn't freeze the monkey; the player keeps control during knockback.

### Half heart pickups
- A stomped blob drops a **half heart** at the spot where it was (centered on the blob's
  hitbox). It floats in place (no gravity) and bobs 3 px like a banana.
- Touching a half heart adds 0.5 hearts and removes it, with a small red sparkle.
- At 10 hearts, a half heart can't be picked up: the monkey passes through it and it stays
  where it is, so the player can come back for it later (see open question 3).
- Half hearts stay until picked up or the level restarts. Level 1 has 6 blobs, so at most
  3 hearts can be won back per run.

### HUD
- Top-right corner, fixed on screen: 10 heart icons in a row, each full, half or empty,
  updated at once when hearts change. The banana counter stays top-left.

### Edge cases
- A hurt that brings hearts to 0 kills at once; no knockback.
- A fall that brings hearts to 0 is a death: the level restarts (no respawn first).
- No hurts, falls or pickups while frozen (dead or after winning).
- Two overlapping blobs: stomping one and touching the other in the same frame costs 2 hearts
  instead of killing (the known issue in combat.md gets milder; it doesn't go away).

## Doc changes

New page `docs/player/health.md`, prefix `HLT`:

| Rule | Change | New text |
|---|---|---|
| HLT-001 | add | **Hearts.** The player has hearts, counted in halves. A level starts with `HEALTH.maxHearts` (10). Hearts never go above `HEALTH.maxHearts`. |
| HLT-002 | add | **Hurt by a blob.** A blob touch that isn't a stomp (CMB-001) removes `HEALTH.blobDamage` (2) hearts, unless the player is invincible (HLT-004). |
| HLT-003 | add | **Knockback.** After a hurt that leaves at least half a heart, the player's speed is set to `HEALTH.knockbackX` (140 px/s) away from the blob's center and `HEALTH.knockbackY` (200 px/s) upward. If the centers are level, away means opposite the way the player faces. The player keeps control. |
| HLT-004 | add | **Invincibility.** For `HEALTH.invincibleTime` (1000 ms) after a hurt or a fall, blob touches that aren't stomps are ignored. Stomps still count. |
| HLT-005 | add | **Falling into a pit.** When the top of the player's hitbox goes below the bottom of the level, `HEALTH.pitDamage` (2) hearts are removed. If any are left, the player respawns at the respawn point (DTH-004) and is invincible (HLT-004). |
| HLT-006 | add | **Out of hearts.** When hearts reach 0 from a hurt or a fall, the player dies (DTH-003). |
| HLT-007 | add | **Healing.** Picking up a half heart (ITM-007) adds 0.5 hearts. |
| HLT-008 | add | **Hearts reset only on restart.** Hearts go back to 10 only when the level starts or restarts (death, R, or from the title screen). |

Plus a state table on that page: Normal → Invincible (hurt or fall, hearts left) → Normal (after 1000 ms); any → Dead (0 hearts).

Other pages:

| Rule | Change | New text |
|---|---|---|
| DTH-001 | remove | ~~One hit~~ (removed by spec 0001; see HLT-002, HLT-006) |
| DTH-002 | remove | ~~Falling out of the level~~ (removed by spec 0001; see HLT-005) |
| DTH-003 | change | Death sequence: frozen, hidden, shake and red flash (FX-006). After 600 ms the level restarts from scratch (GAME-001). |
| DTH-004 | change | Respawn (after a fall, HLT-005): the player reappears at the respawn point (the spawn point until spec 0002), standing still, facing right, with no coyote time or buffered jump. Hearts are kept. |
| DTH-005 | change | **The world doesn't reset on a fall.** After a fall respawn, bananas, blobs and half hearts stay as they were. A death resets everything (DTH-003). |
| DTH-006 | keep | (unchanged; also covers falls: no fall while dead or after winning) |
| CMB-001 | change | Last line: "Any other touch hurts the player (HLT-002)." |
| CMB-004 | change | Blob touches are ignored while the player is frozen. Non-stomp touches are also ignored while invincible (HLT-004). |
| ENM-006 | change | See combat.md: a stomp defeats the blob and drops a half heart (ITM-006); any other touch hurts the player (HLT-002). |
| ITM-004 | change | Collected bananas stay collected after a fall (DTH-005). A death or restart resets them. |
| ITM-005 | change | **Only two kinds of item:** bananas and half hearts. No power-ups. |
| ITM-006 | add | **Half heart drop.** A stomped blob leaves a half heart centered where its hitbox was. It doesn't fall, and bobs 3 px (FX-009). |
| ITM-007 | add | **Picking up a half heart.** Touching it with fewer than 10 hearts removes it and heals 0.5 (HLT-007), with a red sparkle (FX-009). |
| ITM-008 | add | **Full hearts.** At 10 hearts, touching a half heart does nothing; it stays. |
| ITM-009 | add | **Half hearts persist** until picked up or the level restarts. |
| UI-005 | change | There's no pause menu, options, lives display, timer or score. |
| UI-007 | add | **Hearts display.** Top-right, fixed on screen: 10 heart icons in a row, each full, half or empty, showing current hearts. |
| FX-008 | add | **Hurt.** Camera shakes 100 ms at 0.006 and flashes red for 120 ms. While invincible the monkey blinks (visible/hidden every 80 ms). |
| FX-009 | add | **Half heart.** Bobs 3 px, 600 ms each way. Picking one up bursts 8 red particles. |
| GAME-003 | change | **Losing.** Running out of hearts restarts the level from scratch (HLT-006). There are no lives, timer or game-over screen. |

Glossary additions: **Heart** (unit of health; the player has up to 10), **Half heart** (the
pickup a stomped blob drops), **Hurt** (losing hearts to a blob touch), **Invincible** (the
1000 ms after a hurt or fall when blob touches are ignored), **Fall** (dropping into a pit:
costs hearts and respawns). Update **Respawn** ("after a fall") and **Frozen** (unchanged).

`docs/README.md`: add the health.md row to the index and `HLT` to the prefix registry.

## Tuning constants
| Constant | Value | New or changed |
|---|---|---|
| `HEALTH.maxHearts` | 10 hearts | new |
| `HEALTH.blobDamage` | 2 hearts | new |
| `HEALTH.pitDamage` | 2 hearts (starting value) | new |
| `HEALTH.dropHeal` | 0.5 hearts | new |
| `HEALTH.invincibleTime` | 1000 ms (starting value) | new |
| `HEALTH.knockbackX` | 140 px/s (starting value) | new |
| `HEALTH.knockbackY` | 200 px/s (starting value) | new |

## Open questions
Guesses I made that need the player's call:
- [x] 1. **Restart means the whole level?** Proposed: at 0 hearts the level restarts from scratch,
      so bananas reset and blobs come back. Alternative: respawn at the start with 10 hearts and
      keep bananas and defeated blobs.
- [x] 2. **Pits:** you come back near where you fell in, using respawn flags (player, 2026-12-19;
      flags are spec 0002). Still a guess: a fall costs 2 hearts. Alternative: falls cost nothing.
- [x] 3. **Half heart at full health:** proposed it stays on the ground for later. Alternative:
      it's picked up and wasted.
- [x] 4. **Max hearts:** proposed 10 is also the cap. Alternative: half hearts can take you above 10.
- [x] 5. **Invincibility and knockback:** 1000 ms of blinking invincibility and a small push back
      after a hit. Needed so one touch doesn't drain every heart; the values are guesses.

## Alternatives considered
- **Lives instead of hearts** (3 lives, one-hit deaths): simpler, but doesn't match the ask and
  gives blob kills no reward.
- **Respawn at the start after every hurt** (keep hearts as a counter): punishing and makes the
  half heart drops hard to use.
- **Whole hearts only** (10 hearts, drop 1): simpler display, but the player asked for half hearts.

## Decisions
- 2026-12-19: Accepted as written, with every open question answered as proposed (player: "lets implement these changes").
- 2026-12-19: Enemy redesign (angry chasing monkeys) is out of scope for this spec. (Player.)
- 2026-12-19: Kill drop is half a heart, not 1.5. (Player corrected it.)
- 2026-12-19: After a pit you come back where you fell in, not at the start, via respawn point
  flags (player). Flags are split into spec 0002 to keep this spec to one change.
- 2026-12-19 (implementation): added `HEALTH.blinkInterval` (80 ms) to config instead of
  hardcoding the blink. A fall respawns at once (no 600 ms pause like a death). Found while testing:
  the stomp bounce usually carries the player through the new half heart, so it's picked up at
  once below 10 hearts; logged as a known issue in items.md for the player to decide.

## Implementation notes
- `src/config.ts`: add `HEALTH`.
- `GameScene.ts`: `hearts` field, `hurt()`, `fall()`; `die()` now ends in `scene.restart()`;
  stomp spawns a half heart in a static group with an overlap that checks hearts < max.
  Move the pit check from `die()` to `fall()`.
- `Player.ts`: `invincibleUntil` timer, `knockback(vx, vy)`, blink tween; clear on respawn
  of the scene.
- `BootScene.ts`: textures `heart-full`, `heart-half`, `heart-empty` (HUD), `half-heart` (pickup).
- Store health as an integer count of half hearts internally to avoid float drift.
- Expose hearts on the scene for Playwright checks (`window.game`).

## Acceptance criteria
Manual checks with Playwright through `window.game` (no test runner yet):
- [x] HLT-001: a new level shows 10 full hearts; hearts never read above 10.
- [x] HLT-002: walking into a blob drops hearts from 10 to 8; the blob survives.
- [x] HLT-003: after the hurt, the player moves away from the blob and upward.
- [x] HLT-004: staying on a blob for 900 ms after a hurt costs no more hearts; a stomp in that time still defeats a blob.
- [x] HLT-005: falling in a pit drops hearts by 2 and respawns at the respawn point.
- [x] HLT-006 / DTH-003: at 2 hearts, a hurt kills; after 600 ms the level restarts with 10 hearts, 0 bananas and all 6 blobs.
- [x] HLT-007 / ITM-006 / ITM-007: stomping a blob leaves a half heart; picking it up at 8 hearts gives 8.5.
- [x] ITM-008: at 10 hearts the half heart stays after touching it.
- [x] DTH-005: after a fall, collected bananas and defeated blobs stay as they were.
- [x] UI-007: the HUD shows full, half and empty hearts correctly at 8.5 hearts.
- [x] FX-008: the monkey blinks during invincibility.
