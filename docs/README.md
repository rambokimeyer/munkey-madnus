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

Add a row here whenever you add a page. See the prefix registry below.

## Writing rules

### 1. Rules have stable IDs
Each behavior a player could notice is a numbered rule:

```markdown
### MOV-004: Variable jump height
Releasing jump while rising multiplies upward velocity by `JUMP_CUT_MULTIPLIER` (0.5).
```

- Format: `PREFIX-NNN`, numbered upward within the page, never reused.
- When removing a rule, keep its heading struck through so the ID stays reserved:
  `### ~~MOV-004: Variable jump height~~ (removed by spec 0007)`.
- When changing a rule, keep its ID if it's the same behavior; give it a new ID if the meaning changes.

### 2. Numbers, units and constants
- Give exact values with units: ms, px, px/s, px/s², tiles, frames (at 60 fps).
- Name the tuning constant and its current value: `` `COYOTE_TIME_MS` (100 ms) ``.
  The tuning config holds the real value; the doc explains it.
- Size is in tiles where possible (1 tile = TBD px; see glossary).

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

### 6. Use glossary terms
Use the terms in [glossary.md](glossary.md) exactly. Add a new term there before using it.

## Page template

Copy [_template.md](_template.md) for new pages.

## Rule prefix registry

| Prefix | Page |
|---|---|
| `GAME` | game-overview.md |

Expected future prefixes (claim one when the page is created): `MOV` movement, `CMB` combat,
`HP` health and damage, `PHY` physics, `LVL` levels, `HAZ` hazards, `ENM` enemies,
`ITM` items and power-ups, `CAM` camera, `UI` HUD and menus, `AUD` audio, `CTL` controls.
