import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config';

/**
 * Title screen. Browsers only allow full-screen (and sound) after the player
 * clicks or presses a key, so the game starts from here.
 */
export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const cx = GAME_WIDTH / 2;
    this.add.tileSprite(0, GAME_HEIGHT - 120, GAME_WIDTH, 120, 'hills').setOrigin(0);
    this.add.tileSprite(0, GAME_HEIGHT - 110, GAME_WIDTH, 110, 'hills-near').setOrigin(0);

    this.add
      .text(cx, 110, 'MUNKEY MADNUS', {
        fontFamily: 'monospace',
        fontSize: '40px',
        fontStyle: 'bold',
        color: '#ffe135',
        stroke: '#5a3311',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    const monkey = this.add.image(cx, 175, 'player').setScale(3);
    this.tweens.add({ targets: monkey, y: 165, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    const prompt = this.add
      .text(cx, 240, 'Click or press any key to play', {
        fontFamily: 'monospace',
        fontSize: '16px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4,
      })
      .setOrigin(0.5);
    this.tweens.add({ targets: prompt, alpha: 0.3, duration: 700, yoyo: true, repeat: -1 });

    this.add
      .text(cx, 275, 'Move: Arrows / A D    Jump: Space / W / Up    Full-screen: F', {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    const start = () => {
      if (!this.scale.isFullscreen) this.scale.startFullscreen();
      this.scene.start('Game');
    };
    this.input.once('pointerup', start);
    this.input.keyboard?.once('keydown', start);
    this.input.gamepad?.once('down', start);
  }
}
