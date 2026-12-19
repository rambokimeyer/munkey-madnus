# Game docs: source of truth

These pages describe how munkey-madnus behaves **today**. They are the requirements for the game.

- Only describe what is built. Planned behavior belongs in `../specs/`.
- If the code and a doc disagree, that's a bug in one of them. Don't quietly change either.
- Every change to these docs comes from an implemented spec, or from a fix that makes the
  docs match agreed behavior.

## Index

| Page | Covers | Rule prefix |
|---|---|---|
| [glossary.md](glossary.md) | Canonical terms | — |
| [game-overview.md](game-overview.md) | Pitch, pillars, core loop, win/lose | `GAME` |
| [controls.md](controls.md) | Input map, system keys | `CTL` |
| [player/movement.md](player/movement.md) | Running, jumping, coyote time, jump buffer | `MOV` |
| [player/health.md](player/health.md) | Hearts, hurts, falls, healing | `HLT` |
| [player/death-and-respawn.md](player/death-and-respawn.md) | Dying and coming back | `DTH` |
| [combat.md](combat.md) | Stomping and contact damage | `CMB` |
| [enemies/blob.md](enemies/blob.md) | The blob enemy | `ENM` |
| [items.md](items.md) | Bananas | `ITM` |
| [world/physics.md](world/physics.md) | Tiles, gravity, platforms, level edges | `PHY` |
| [world/levels.md](world/levels.md) | Level map format, respawn flags, Level 1 | `LVL` |
| [camera.md](camera.md) | Resolution, camera follow, parallax | `CAM` |
| [ui.md](ui.md) | Title screen, HUD, win screen | `UI` |
| [feedback.md](feedback.md) | Squash and stretch, particles, shake | `FX` |

Add a row here whenever you add a page. See the prefix registry below.

## Writing rules

### 1. Rules have stable IDs
Each behavior a player could notice is a numbered rule:

```markdown
### MOV-010: Variable jump height
If jump is released while a jump is still rising, upward speed is multiplied by
`PLAYER.jumpCutMultiplier` (0.45) once.
```

- Format: `PREFIX-NNN`, numbered upward within the page, never reused.
- When removing a rule, keep its heading struck through so the ID stays reserved:
  `### ~~MOV-010: Variable jump height~~ (removed by spec 0007)`.
- When changing a rule, keep its ID if it's the same behavior; give it a new ID if the meaning changes.

### 2. Numbers, units and constants
- Give exact values with units: ms, px, px/s, px/s², tiles, frames (at 60 fps).
- Name the tuning constant and its current value: `` `PLAYER.coyoteTime` (90 ms) ``.
  `src/config.ts` holds the real value; the doc explains it. If a value is still hardcoded
  elsewhere, say where ("hardcoded, `GameScene.ts`").
- Give sizes in px and, where it helps, tiles (1 tile = 16 px).

### 3. Behavior over adjectives
"Jumps feel floaty" is not a rule. Say the apex height, the time to apex and the gravity.
Put feel goals in an **Intent** section, separate from the rules.

### 4. Write out edge cases
Interactions between systems (damage during a dash, landing on an enemy mid-knockback)
each get a rule, usually in the page of the system that takes priority.

### 5. Use state tables for anything with states
Players, enemies, doors, moving platforms:

| State | Enters when | Exits to | Notes |
|---|---|---|---|
| Idle | grounded, no input | Run, Jump, Fall | |

### 6. Known issues aren't rules
If the code does something that looks unintended, list it under **Known issues** on the page,
not as a rule. Each one needs a decision: fix the code (no spec needed if it restores the
intended behavior), or turn it into a rule.

### 7. Derived numbers are labeled
Values that follow from constants (jump height, jump distance) can be listed under
**Derived numbers** for level design. They aren't rules; the constants are.

### 8. Use glossary terms
Use the terms in [glossary.md](glossary.md) exactly. Add a new term there before using it.

## Page template

Copy [_template.md](_template.md) for new pages.

## Rule prefix registry

| Prefix | Page |
|---|---|
| `GAME` | game-overview.md |
| `CTL` | controls.md |
| `MOV` | player/movement.md |
| `HLT` | player/health.md |
| `DTH` | player/death-and-respawn.md |
| `CMB` | combat.md |
| `ENM` | enemies/blob.md (a new enemy page claims its own prefix) |
| `ITM` | items.md |
| `PHY` | world/physics.md |
| `LVL` | world/levels.md |
| `CAM` | camera.md |
| `UI` | ui.md |
| `FX` | feedback.md |

Unclaimed ideas: `HAZ` hazards, `AUD` audio.
