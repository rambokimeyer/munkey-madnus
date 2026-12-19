# Camera and screen

Rule prefix: `CAM`
Code: `src/main.ts`, `src/scenes/GameScene.ts` (`create`, `createBackground`, `update`)

## Rules

### CAM-001: Resolution and scaling
The game is drawn at `GAME_WIDTH` × `GAME_HEIGHT` (640 × 360 px, 40 × 22.5 tiles) and scaled to
fit the browser window, keeping its shape, centered, with black bars. Pixels stay sharp.

### CAM-002: Following the player
The camera follows the player smoothly (lerp 0.12 on both axes) with a dead zone of 24 × 40 px
around the screen center, inside which the player can move without the camera moving.

### CAM-003: Camera limits
The camera never shows outside the level: it stops at the level's edges.

### CAM-004: Parallax background
Behind the level: a sky-blue fill (#6ec6ff), far hills scrolling at 0.15× the camera's
horizontal movement, near hills at 0.35×, and 12 clouds at 0.10×, 0.15× or 0.20×. The hills
repeat forever. The 12 clouds sit in one row and move so slowly that only about the first
six are ever on screen in Level 1.

### CAM-005: Full-screen
Starting the game from the title screen enters full-screen (UI-001). **F** toggles it in the
level (CTL-004).

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `GAME_WIDTH` × `GAME_HEIGHT` | 640 × 360 | px | `config.ts` |
| Follow lerp | 0.12 | — | hardcoded, `GameScene.ts` |
| Dead zone | 24 × 40 | px | hardcoded, `GameScene.ts` |
| Parallax factors | 0.15, 0.35, clouds 0.10–0.20 | × | hardcoded, `GameScene.ts` |
