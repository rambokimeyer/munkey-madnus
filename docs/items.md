# Items

Rule prefix: `ITM`
Code: `src/scenes/GameScene.ts` (`buildLevel`, `collectBanana`, `dropHalfHeart`, `collectHalfHeart`)

## Intent
Bananas are optional collectibles that reward exploring and riskier jumps. Half hearts reward
defeating blobs.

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
Collected bananas stay collected after a fall (DTH-005). A death or restart resets them.

### ITM-005: Only two kinds of item
The only items are bananas and half hearts. There are no power-ups.

### ITM-006: Half heart drop
A stomped blob leaves a half heart centered where its hitbox was. It doesn't fall, and bobs
3 px (FX-009).

### ITM-007: Picking up a half heart
Touching a half heart with fewer than 10 hearts removes it and heals 0.5 hearts (HLT-007), with
a red sparkle (FX-009). Not while frozen.

### ITM-008: Full hearts
At 10 hearts, touching a half heart does nothing; it stays where it is.

### ITM-009: Half hearts persist
Half hearts stay until picked up or the level restarts.

## Known issues
- **Instant pickup:** the stomp bounce usually carries the player straight through the half
  heart the blob just dropped, so below 10 hearts it's picked up at once. Intended? Needs a
  decision.
