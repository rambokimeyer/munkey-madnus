import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, GRAVITY } from './config';
import { BootScene } from './scenes/BootScene';
import { TitleScene } from './scenes/TitleScene';
import { GameScene } from './scenes/GameScene';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#6ec6ff',
  pixelArt: true, // keep pixels sharp when scaled up
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT, // scale to the window, keeping the aspect ratio
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: GRAVITY },
      debug: false, // set true to see hitboxes
    },
  },
  input: {
    gamepad: true,
  },
  scene: [BootScene, TitleScene, GameScene],
});

// Handy for debugging in the browser console during development.
if (import.meta.env.DEV) (window as unknown as { game: Phaser.Game }).game = game;
