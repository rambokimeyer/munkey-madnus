# UI: title screen, HUD and win screen

Rule prefix: `UI`
Code: `src/scenes/TitleScene.ts`, `src/scenes/GameScene.ts` (`createHud`, `updateHud`, `win`)

## Rules

### UI-001: Title screen
Shows the title "MUNKEY MADNUS", the monkey bobbing up and down at 3× size, a blinking prompt
"Click or press any key to play", and a control hint. Clicking or tapping (on release), any key
or any gamepad button enters full-screen (if not already) and starts the level.

### UI-002: Title control hint
The hint reads: "Move: Arrows / A D    Jump: Space / W / Up    Full-screen: F".

### UI-003: Banana counter
In the level's top-left corner, fixed on screen: a banana icon and
"<collected> / <total in level>", updated as bananas are collected.

### UI-004: Win screen
On reaching the goal, centered and fixed on screen over the frozen level: "LEVEL COMPLETE!",
then "Bananas: <collected> / <total>" and "Press R to play again". The level keeps running
behind it (blobs keep walking). R restarts, Esc goes to the title screen.

### UI-005: No other UI
There's no pause menu, options, lives display, timer or score.

### UI-006: Text style
All text is bold or plain monospace with a dark outline. Titles are banana-yellow (#ffe135)
with a brown outline.

### UI-007: Hearts display
In the level's top-right corner, fixed on screen: 10 heart icons in a row, each full, half or
empty, showing the player's hearts (HLT-001). Updated as soon as hearts change.

