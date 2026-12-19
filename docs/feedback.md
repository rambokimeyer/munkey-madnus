# Feedback: game feel effects

Rule prefix: `FX`
Code: `src/objects/Player.ts`, `src/scenes/GameScene.ts`, `src/scenes/BootScene.ts`

## Intent
Small visual effects that make actions feel physical. They don't affect gameplay or hitboxes.

## Rules

### FX-001: Squash and stretch
The drawn monkey's scale is set, then eases back to normal over 160 ms (Quad.out):

| Trigger | Scale (x, y) |
|---|---|
| Jump | 0.75, 1.3 (stretch) |
| Landing after falling faster than 150 px/s | 1.3, 0.7 (squash) |
| Stomp bounce | 0.8, 1.2 |

### FX-002: Dust
Small beige dust particles burst from the player's feet: 4 on a jump, 6 on a landing that
squashes (FX-001).

### FX-003: Banana sparkle
Collecting a banana bursts 8 yellow particles where it was.

### FX-004: Banana bob
Bananas bob up and down 3 px, 600 ms each way, out of step with each other based on their position.

### FX-005: Stomp
The stomped blob squashes to 20% height, drops 4 px and fades out over 200 ms. The camera shakes
for 80 ms at intensity 0.004.

### FX-006: Death
The camera shakes for 150 ms at intensity 0.01 and flashes red for 250 ms.

### FX-007: Placeholder art
All graphics are placeholder shapes generated in code at startup (`BootScene.ts`). There is
no sound.

## Tuning constants
All values on this page are hardcoded in `Player.ts` and `GameScene.ts`.
