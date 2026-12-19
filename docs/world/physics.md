# World and physics

Rule prefix: `PHY`
Code: `src/main.ts`, `src/scenes/GameScene.ts` (`create`, `buildLevel`), `src/config.ts`

## Rules

### PHY-001: Physics engine
The game uses Phaser Arcade physics: axis-aligned rectangular hitboxes, no rotation or slopes.

### PHY-002: Tile size
One tile is `TILE_SIZE` (16 px) square.

### PHY-003: Gravity
Gravity is `GRAVITY` (900 px/s²) straight down, for the player and blobs.

### PHY-004: Solid ground
Ground tiles (`#`) are solid on every side for the player and blobs.

### PHY-005: One-way platforms
One-way platform tiles (`=`) are solid only on their top face. The player can jump up
through them from below and walk through them sideways, and lands on top. There's no way to
drop down through one.

### PHY-006: Level edges
Nothing stops the player or blobs at the edges of the level: they can move past the left,
right and top edges. Falling out of the bottom kills the player (DTH-002).
Level 1 has a wall of ground tiles on its right edge (LVL-007). See Known issues for the left edge.

### PHY-007: Hazards
Pits are the only terrain hazard. There are no spikes, water or moving platforms.

## Known issues
- **Left edge isn't a wall (confirmed in the running game).** `GameScene.create` sets world
  bounds and a comment says the sides are solid, but no body has world-bounds collision turned
  on, so the bounds do nothing. Holding left from the start of Level 1 walks the monkey off the
  left end of the ground, and it falls and dies. Intended: solid left and right edges? Needs a decision.

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `TILE_SIZE` | 16 | px | `config.ts` |
| `GRAVITY` | 900 | px/s² | `config.ts` |
