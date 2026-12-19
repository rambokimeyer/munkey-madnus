# Game overview

Rule prefix: `GAME`
Related: [controls.md](controls.md), [ui.md](ui.md), [world/levels.md](world/levels.md)

## Pitch
A browser platformer where you play a monkey running and jumping through a grassy side-scrolling
level, collecting bananas, stomping purple blobs and racing to the goal flag before running out
of hearts.

## Pillars
TODO (user): 3–5 principles that settle design arguments. Not yet decided.

## Core loop
- **Second to second:** run, jump over pits and blobs, stomp blobs, grab bananas and half hearts.
- **Level:** get from the spawn point to the goal flag. Bananas are optional.
- **Session:** one level, replayable with **R**.

## Rules

### GAME-001: Scene flow
The game boots into the title screen, then the level. From the level, **Esc** returns to the
title screen and **R** restarts the level from scratch. See [ui.md](ui.md) and [controls.md](controls.md).

### GAME-002: Win condition
Touching the goal flag completes the level (see [world/levels.md](world/levels.md), LVL-006).
Collecting bananas is not required.

### GAME-003: Losing
Running out of hearts restarts the level from scratch (HLT-006, DTH-003). There are no lives,
timer or game-over screen (see [player/health.md](player/health.md)).

### GAME-004: One level
The game has one level, Level 1. Completing it does not lead to another level.

### GAME-005: Platform
The game runs in a desktop or mobile web browser as static files. It is played with a keyboard
or gamepad; there are no touch controls (see [controls.md](controls.md)).

## Out of scope (today)
Multiplayer, saving progress, sound and music, touch controls, multiple levels.
