# Levels

Rule prefix: `LVL`
Code: `src/levels/level1.ts`, `src/scenes/GameScene.ts` (`buildLevel`)

## Rules

### LVL-001: Text map format
A level is an array of strings. Each character is one tile, rows go top to bottom, and short
rows are padded with empty space to the longest row.

| Char | Meaning |
|---|---|
| ` ` (space) | Empty |
| `#` | Solid ground (PHY-004). Drawn grass-topped if the tile above isn't `#`, otherwise dirt. |
| `=` | One-way platform (PHY-005) |
| `P` | Player spawn point (one per level) |
| `B` | Banana (ITM-001) |
| `E` | Blob (ENM-001) |
| `G` | Goal flag (one per level) |
| `C` | Respawn flag (LVL-008) |

Any other character is treated as empty.

### LVL-002: Level size
The level's size in pixels is (longest row × 16) by (number of rows × 16).

### LVL-003: Spawn point
The player starts standing on the bottom of the `P` tile, horizontally centered. Respawning after
a fall uses the respawn point (LVL-010).

### LVL-004: Background
The level is drawn over a sky-blue background with two layers of scrolling hills and clouds
(CAM-004).

### LVL-005: Goal flag
The goal flag is 16 × 32 px, standing on the bottom of the `G` tile. Its hitbox is the whole
image. If a map has no `G`, the level can't be won.

### LVL-006: Reaching the goal
Touching the flag wins the level: the player is frozen and the win screen appears (UI-004).

### LVL-008: Respawn flag
16 × 32 px, standing on the bottom of the `C` tile, horizontally centered. Its hitbox is the
whole image. Its pennant is grey until touched.

### LVL-009: Touching a respawn flag
Touching a respawn flag makes it the respawn point and turns its pennant green (FX-010). Only the
last flag touched is active, even if it's behind the player; the one before turns grey again.
Touching the active flag does nothing. Flags don't block anything.

### LVL-010: Respawn point
Where a fall puts the player back: standing on the bottom of the active respawn flag's tile,
centered. If no flag has been touched since the level started, it's the spawn point.

### LVL-011: Flags reset on restart
A level restart (a death, R or from the title screen) makes the spawn point the respawn point
again and turns every flag grey.

### LVL-007: Level 1 layout
Level 1 is defined in `src/levels/level1.ts`. Its layout is described below; the map file is
the exact source.

## Level 1
`src/levels/level1.ts`. 134 × 24 tiles (2144 × 384 px).
- Spawn at column 3; goal flag at column 125, nine tiles from the right edge.
- 16 bananas, 6 blobs.
- A 2-tile-wide wall runs up the right edge, 12 tiles above the floor.
- The main floor starts at the level's left edge with no wall (see PHY-006).
- 4 pits in the main floor: 2, 3, 4 and 3 tiles wide, at columns 18, 35, 61 and 91.
- 4 respawn flags on the main floor at columns 16, 33, 59 and 89, each 2 tiles before a pit.

