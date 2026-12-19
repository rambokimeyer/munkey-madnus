import Phaser from 'phaser';
import { TILE_SIZE } from '../config';

/**
 * Creates placeholder graphics in code so the game runs with no art files.
 * Later, replace these with real images: put PNGs in /public/assets and load
 * them in preload() with this.load.image(...) or this.load.spritesheet(...),
 * using the same texture keys.
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    this.makeTiles();
    this.makePlayer();
    this.makeBanana();
    this.makeEnemy();
    this.makeFlag();
    this.makeRespawnFlag();
    this.makeHearts();
    this.makeBackground();
    this.makeParticle();
    this.scene.start('Title');
  }

  private draw(key: string, w: number, h: number, paint: (g: Phaser.GameObjects.Graphics) => void) {
    const g = this.add.graphics();
    paint(g);
    g.generateTexture(key, w, h);
    g.destroy();
  }

  /** Tileset: 0 = dirt, 1 = grass-topped dirt, 2 = wooden one-way platform. */
  private makeTiles() {
    const T = TILE_SIZE;
    this.draw('tiles', T * 3, T, (g) => {
      // dirt
      g.fillStyle(0x8b5a2b).fillRect(0, 0, T, T);
      g.fillStyle(0x6e4420).fillRect(3, 4, 2, 2).fillRect(10, 9, 2, 2).fillRect(6, 12, 2, 1);
      // grass on dirt
      g.fillStyle(0x8b5a2b).fillRect(T, 0, T, T);
      g.fillStyle(0x6e4420).fillRect(T + 4, 10, 2, 2).fillRect(T + 11, 13, 2, 1);
      g.fillStyle(0x4caf50).fillRect(T, 0, T, 5);
      g.fillStyle(0x388e3c).fillRect(T + 2, 5, 2, 1).fillRect(T + 9, 5, 3, 1);
      // platform
      g.fillStyle(0xc68642).fillRect(T * 2, 0, T, 6);
      g.fillStyle(0x8d5524).fillRect(T * 2, 5, T, 1).fillRect(T * 2 + 2, 6, 2, 4).fillRect(T * 2 + 12, 6, 2, 4);
    });
  }

  private makePlayer() {
    this.draw('player', 14, 16, (g) => {
      g.fillStyle(0x7b4a1e).fillCircle(7, 6, 6); // head
      g.fillCircle(1.5, 5, 2).fillCircle(12.5, 5, 2); // ears
      g.fillRect(3, 10, 8, 5); // body
      g.fillRect(3, 14, 3, 2).fillRect(8, 14, 3, 2); // feet
      g.fillStyle(0xe8c39e).fillEllipse(7.5, 7.5, 9, 7); // face
      g.fillStyle(0xe8c39e).fillRect(5, 11, 4, 3); // belly
      g.fillStyle(0x000000).fillRect(6, 5, 1, 2).fillRect(9, 5, 1, 2); // eyes (facing right)
      g.fillStyle(0x5a3311).fillRect(7, 9, 3, 1); // mouth
    });
  }

  private makeBanana() {
    this.draw('banana', 12, 12, (g) => {
      g.lineStyle(3, 0xffe135);
      g.beginPath();
      g.arc(6, 1, 8, Phaser.Math.DegToRad(30), Phaser.Math.DegToRad(150));
      g.strokePath();
      g.fillStyle(0x5a3a1a).fillRect(0, 3, 2, 2); // stem
    });
  }

  private makeEnemy() {
    this.draw('enemy', 14, 12, (g) => {
      g.fillStyle(0x8e24aa).fillEllipse(7, 7, 14, 10);
      g.fillStyle(0xffffff).fillCircle(4.5, 5, 2).fillCircle(9.5, 5, 2);
      g.fillStyle(0x000000).fillRect(4, 5, 1, 1).fillRect(9, 5, 1, 1);
      g.fillStyle(0x4a148c).fillRect(2, 11, 3, 1).fillRect(9, 11, 3, 1);
    });
  }

  private makeFlag() {
    this.draw('flag', 16, 32, (g) => {
      g.fillStyle(0xdddddd).fillRect(2, 0, 2, 32);
      g.fillStyle(0xff5252).fillTriangle(4, 2, 15, 7, 4, 12);
      g.fillStyle(0xffd54f).fillCircle(3, 1, 2);
    });
  }

  /** Respawn flag (LVL-008): thin pole, grey pennant; green once active (LVL-009). */
  private makeRespawnFlag() {
    const flag = (key: string, color: number) =>
      this.draw(key, 16, 32, (g) => {
        g.fillStyle(0xbbbbbb).fillRect(3, 0, 1, 32);
        g.fillStyle(color).fillTriangle(4, 2, 13, 6, 4, 10);
      });
    flag('respawn-flag', 0x9e9e9e);
    flag('respawn-flag-on', 0x4caf50);
  }

  /** Hearts for the HUD (UI-007); the half heart doubles as the pickup (ITM-006). */
  private makeHearts() {
    const heart = (g: Phaser.GameObjects.Graphics, color: number) => {
      g.fillStyle(color).fillCircle(2.5, 2.5, 2.5).fillCircle(6.5, 2.5, 2.5).fillTriangle(0, 3, 9, 3, 4.5, 8);
    };
    this.draw('heart-full', 9, 8, (g) => heart(g, 0xe53935));
    this.draw('heart-empty', 9, 8, (g) => heart(g, 0x4a2a2a));
    this.draw('heart-half', 9, 8, (g) => {
      heart(g, 0x4a2a2a);
      g.fillStyle(0xe53935).fillCircle(2.5, 2.5, 2.5).fillTriangle(0, 3, 4.5, 3, 4.5, 8).fillRect(2.5, 0.5, 2, 3);
    });
    this.draw('half-heart', 5, 8, (g) => {
      g.fillStyle(0xe53935).fillCircle(2.5, 2.5, 2.5).fillTriangle(0, 3, 4.5, 3, 4.5, 8).fillRect(2.5, 0.5, 2.5, 3);
    });
  }

  private makeBackground() {
    // Distant hills, drawn as strips that repeat seamlessly left to right
    // (each hill is also drawn one strip-width to each side so the edges match).
    const hills = (key: string, w: number, h: number, color: number, bumps: [number, number, number][]) =>
      this.draw(key, w, h, (g) => {
        g.fillStyle(color);
        for (const [x, y, r] of bumps) {
          for (const dx of [-w, 0, w]) g.fillCircle(x + dx, y, r);
        }
        g.fillRect(0, h - 20, w, 20);
      });
    hills('hills', 320, 120, 0x9ad7a5, [[60, 130, 80], [190, 135, 90], [300, 130, 70]]);
    hills('hills-near', 256, 110, 0x5fae6c, [[40, 120, 50], [150, 125, 60], [235, 120, 45]]);
    this.draw('cloud', 48, 20, (g) => {
      g.fillStyle(0xffffff, 0.9);
      g.fillCircle(14, 12, 8).fillCircle(26, 9, 9).fillCircle(37, 12, 7).fillRect(14, 12, 24, 8);
    });
  }

  private makeParticle() {
    this.draw('dot', 3, 3, (g) => {
      g.fillStyle(0xffffff).fillRect(0, 0, 3, 3);
    });
  }
}
