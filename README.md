# Munkey Madnus

A full-screen 2D platformer for the web browser, built with [Phaser 4](https://phaser.io/), TypeScript and [Vite](https://vite.dev/).

## Running it

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). The page reloads by itself when you save a change.

To make a version you can upload anywhere (itch.io, GitHub Pages, Netlify…):

```bash
npm run build
```

The finished game is in the `dist/` folder: plain static files, no server needed.

## Publishing to GitHub Pages

`.github/workflows/deploy-pages.yml` builds the game and publishes it to GitHub Pages on every push to `main` (or by hand from the **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**).

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. The game then appears at `https://<your-username>.github.io/munkey-madnus/`.

## Controls

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Move | Arrow keys / A, D | D-pad / left stick |
| Jump (hold for higher) | Space / W / Up / Z | A |
| Full-screen on/off | F | |
| Restart level | R | |
| Back to title | Esc | |

## Project layout

```
index.html              page that hosts the game
src/main.ts             game setup: resolution, scaling, physics
src/config.ts           tuning values: speeds, jump height, gravity, coyote time…
src/levels/level1.ts    the level, drawn as a text map
src/scenes/BootScene.ts placeholder graphics, generated in code
src/scenes/TitleScene.ts title screen (click starts full-screen)
src/scenes/GameScene.ts the level: tiles, bananas, enemies, goal, camera, HUD
src/objects/Player.ts   player movement and game feel
src/objects/Controls.ts keyboard + gamepad input
```

## How it works

- **Resolution:** the game is drawn at 640×360 and scaled to fit any screen, with black bars if the shape doesn't match.
- **Full-screen:** browsers only allow it after a click or key press, so the title screen starts it.
- **Game feel:** the player speeds up and slows down rather than starting and stopping instantly. Coyote time, jump buffering, variable jump height and squash-and-stretch are all set in `src/config.ts` and `src/objects/Player.ts`.
- **Levels:** edit the text map in `src/levels/level1.ts` (`#` ground, `=` one-way platform, `P` start, `B` banana, `E` enemy, `G` goal).
- **Art:** all graphics are placeholders drawn in `BootScene.ts`. To use real art, put PNG files in `public/assets/`, load them in a scene's `preload()` with the same texture names, and remove the matching drawing code.
- **Debugging:** set `debug: true` in `src/main.ts` to see hitboxes. In development, the game object is available in the browser console as `game`.
