# Player movement

Rule prefix: `MOV`
Code: `src/objects/Player.ts`, constants in `src/config.ts` (`PLAYER`, `GRAVITY`)

## Intent
Responsive, forgiving movement: the monkey speeds up and slows down instead of starting and
stopping instantly, turns around quickly, and gets the benefit of the doubt on late or early jumps.

## Rules

### MOV-001: Hitbox
The player's hitbox is 10 × 14 px. The drawn monkey (14 × 16 px) stands centered on the
hitbox's bottom edge and can squash and stretch without changing the hitbox (see [../feedback.md](../feedback.md)).

### MOV-002: Running acceleration
While left or right is held, horizontal speed changes toward that direction by
`PLAYER.groundAccel` (1400 px/s²) when grounded or `PLAYER.airAccel` (900 px/s²) when airborne.

### MOV-003: Quick turnaround
If the held direction is opposite to the current horizontal movement, the acceleration from
MOV-002 is doubled (2800 px/s² on the ground, 1800 px/s² in the air).

### MOV-004: Top speed
Horizontal speed is capped at `PLAYER.maxSpeed` (160 px/s, 10 tiles/s).

### MOV-005: Slowing down
With no horizontal input, horizontal speed drops toward 0 by `PLAYER.groundDecel` (1800 px/s²)
when grounded or `PLAYER.airDecel` (500 px/s²) when airborne, and stops exactly at 0.

### MOV-006: Facing
The monkey faces the direction last held. It faces right after spawning and respawning.

### MOV-007: Jump
A jump sets upward speed to `PLAYER.jumpVelocity` (330 px/s). It happens when a buffered jump
press (MOV-009) and jump permission (MOV-008) overlap. Both are then used up.
With jump held the whole way, the jump rises about 60 px (≈3.8 tiles) over about 0.37 s
(derived from `GRAVITY`).

### MOV-008: Coyote time
The player may jump while grounded and for `PLAYER.coyoteTime` (90 ms) after leaving the ground
without jumping (for example, walking off a ledge).

### MOV-009: Jump buffer
A jump press is remembered for `PLAYER.jumpBufferTime` (120 ms). If the player lands within that
time, the jump happens on landing.

### MOV-010: Variable jump height
If jump is released while a jump is still rising, upward speed is multiplied by
`PLAYER.jumpCutMultiplier` (0.45) once. This applies once per jump and also to stomp bounces
(see [../combat.md](../combat.md), CMB-003). A tap gives a short hop.

### MOV-011: Gravity and fall speed
Gravity is `GRAVITY` (900 px/s²) downward. Falling speed is capped at `PLAYER.maxFallSpeed`
(450 px/s).

### MOV-012: No other moves
The player cannot double jump, wall jump, dash, crouch or climb.

### MOV-013: Frozen
While frozen (dead, or after winning), the player gets no input and its speed is held at 0.

## States

| State | Enters when | Exits to | Notes |
|---|---|---|---|
| Grounded | hitbox blocked below | Rising (jump), Falling (walked off) | coyote timer refilled every frame |
| Rising (jump) | jump starts (MOV-007), or stomp bounce with jump held | Rising (cut), Falling | releasing jump applies MOV-010 |
| Rising (cut) | jump released while rising, or stomp bounce without jump held | Falling | no further cut |
| Falling | upward speed reaches 0, or left the ground | Grounded | coyote time may still allow a jump |
| Frozen | death or win | Grounded/Falling on respawn | see [death-and-respawn.md](death-and-respawn.md) |

## Derived numbers
Not rules; they follow from the constants above and are here for level design.
- Full jump: ≈60 px (3.8 tiles) high, ≈0.73 s in the air on flat ground,
  ≈117 px (7.3 tiles) across at top speed.
- Time to top speed from standing on the ground: ≈0.11 s.

## Tuning constants
| Constant | Value | Unit | Where |
|---|---|---|---|
| `GRAVITY` | 900 | px/s² | `config.ts` |
| `PLAYER.maxSpeed` | 160 | px/s | `config.ts` |
| `PLAYER.groundAccel` | 1400 | px/s² | `config.ts` |
| `PLAYER.airAccel` | 900 | px/s² | `config.ts` |
| `PLAYER.groundDecel` | 1800 | px/s² | `config.ts` |
| `PLAYER.airDecel` | 500 | px/s² | `config.ts` |
| `PLAYER.jumpVelocity` | 330 | px/s | `config.ts` |
| `PLAYER.jumpCutMultiplier` | 0.45 | × | `config.ts` |
| `PLAYER.maxFallSpeed` | 450 | px/s | `config.ts` |
| `PLAYER.coyoteTime` | 90 | ms | `config.ts` |
| `PLAYER.jumpBufferTime` | 120 | ms | `config.ts` |
| Turnaround multiplier | 2 | × | hardcoded, `Player.ts` |
| Hitbox | 10 × 14 | px | hardcoded, `Player.ts` |
