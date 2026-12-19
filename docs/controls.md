# Controls

Rule prefix: `CTL`
Code: `src/objects/Controls.ts`, `src/scenes/GameScene.ts`, `src/scenes/TitleScene.ts`

## Intent
Keyboard and gamepad work at the same time with no setup. Gameplay code only asks
"is left held?", "is jump held?" and "was jump just pressed?".

## Rules

### CTL-001: Gameplay input map
| Action | Keyboard | Gamepad (first pad) |
|---|---|---|
| Move left | Left arrow, A | D-pad left, left stick x < −0.3 |
| Move right | Right arrow, D | D-pad right, left stick x > 0.3 |
| Jump | Space, Up arrow, W, Z | A button |

### CTL-002: Inputs combine
Each action is active if any of its keys or buttons is active. Holding left and right together
cancels out to no horizontal input.

### CTL-003: Jump pressed vs held
"Jump pressed" is true only on the frame a jump key or button goes down. "Jump held" is true
on every frame one is down. Jumping uses *pressed*; variable jump height uses *held*
(see [player/movement.md](player/movement.md)).

### CTL-004: Level keys
In the level (keyboard only, any time, including after winning or while dead):

| Key | Effect |
|---|---|
| F | Toggle full-screen |
| R | Restart the level from scratch |
| Esc | Return to the title screen |

### CTL-005: Starting from the title screen
On the title screen, a mouse click or tap (on release), any key, or any gamepad button starts
the level (see [ui.md](ui.md), UI-001).

### CTL-006: No touch controls
There are no on-screen controls. A touch only starts the game from the title screen.

## Tuning constants
| Constant | Value | Where |
|---|---|---|
| Stick dead zone | 0.3 | hardcoded, `Controls.ts` |

## Known issues
- The control hint on the title screen lists only Arrows/A/D, Space/W/Up and F. It leaves out
  Z, R, Esc and the gamepad (see [ui.md](ui.md), UI-002).
