# Items

Rule prefix: `ITM`
Code: `src/scenes/GameScene.ts` (`buildLevel`, `collectBanana`)

## Intent
Bananas are optional collectibles that reward exploring and riskier jumps.

## Rules

### ITM-001: Banana placement
A banana is placed with `B` in the level map, centered in that tile. It bobs up and down
by 3 px (FX-004).

### ITM-002: Collecting
Touching a banana collects it: it disappears with a yellow sparkle (FX-003) and the banana
count goes up by 1 (UI-003).

### ITM-003: Bananas do nothing else
Bananas give no extra lives, score multiplier or power. They're only counted, and the count
is shown on the win screen (UI-004).

### ITM-004: Bananas persist
Collected bananas stay collected after a death (DTH-005). Restarting the level resets them.

### ITM-005: No other items
There are no power-ups or other pickups.
