import Phaser from 'phaser';
import { ENEMY_SPEED, GAME_HEIGHT, GAME_WIDTH, HEALTH, PLAYER, TILE_SIZE } from '../config';
import { MAX_HALVES, canHeal, damage, heal, heartIcon, toHearts } from '../logic/health';
import { LEVEL_1 } from '../levels/level1';
import { Controls } from '../objects/Controls';
import { Player } from '../objects/Player';

const TILE_DIRT = 0;
const TILE_GRASS = 1;
const TILE_PLATFORM = 2;

type ArcadeSprite = Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;

export class GameScene extends Phaser.Scene {
  private controls!: Controls;
  private player!: Player;
  private layer!: Phaser.Tilemaps.TilemapLayer;
  private enemies!: Phaser.Physics.Arcade.Group;
  private spawn = new Phaser.Math.Vector2();
  private mapHeight = 0;
  private bananasCollected = 0;
  private bananasTotal = 0;
  private bananaText!: Phaser.GameObjects.Text;
  private bgLayers: { sprite: Phaser.GameObjects.TileSprite; factor: number }[] = [];
  private finished = false;
  /** Health in half hearts (HLT-001). */
  private halves = MAX_HALVES;
  /** Scene time until which non-stomp blob touches are ignored (HLT-004). */
  private invincibleUntil = 0;
  private heartIcons: Phaser.GameObjects.Image[] = [];
  private halfHearts!: Phaser.Physics.Arcade.StaticGroup;
  /** Where a fall puts the player back (LVL-010). */
  private respawnPoint = new Phaser.Math.Vector2();
  private activeFlag: Phaser.GameObjects.Image | null = null;

  constructor() {
    super('Game');
  }

  create() {
    this.bananasCollected = 0;
    this.bananasTotal = 0;
    this.finished = false;
    this.bgLayers = [];
    this.halves = MAX_HALVES; // HLT-008
    this.invincibleUntil = 0;
    this.heartIcons = [];
    this.activeFlag = null;

    this.createBackground();
    this.controls = new Controls(this);

    const { width, height } = this.buildLevel(LEVEL_1);
    this.mapHeight = height;
    this.respawnPoint.copy(this.spawn); // LVL-011

    // Solid on the left, right and top edges; open at the bottom so you can fall into pits.
    this.physics.world.setBounds(0, -200, width, height + 400);
    this.physics.world.setBoundsCollision(true, true, false, false);

    const cam = this.cameras.main;
    cam.setBounds(0, 0, width, height);
    cam.startFollow(this.player.sprite, true, 0.12, 0.12);
    cam.setDeadzone(24, 40);
    cam.roundPixels = true;

    this.createHud();

    const kb = this.input.keyboard!;
    kb.on('keydown-F', () => this.scale.toggleFullscreen());
    kb.on('keydown-R', () => this.scene.restart());
    kb.on('keydown-ESC', () => this.scene.start('Title'));
  }

  update(_time: number, delta: number) {
    this.controls.update();
    this.player.update(delta);
    this.updateEnemies();

    // HLT-005, DTH-006: falling out of the level, unless dead or after winning.
    if (!this.finished && !this.player.frozen && this.player.body.top > this.mapHeight) this.fall();
    this.updateBlink();

    const scrollX = this.cameras.main.scrollX;
    for (const bg of this.bgLayers) bg.sprite.tilePositionX = scrollX * bg.factor;
  }

  // ---------------------------------------------------------------------------

  private buildLevel(rows: string[]) {
    const cols = Math.max(...rows.map((r) => r.length));
    const at = (r: number, c: number) => (rows[r] ?? '')[c] ?? ' ';

    const data: number[][] = [];
    const bananas: Phaser.Math.Vector2[] = [];
    const enemySpots: Phaser.Math.Vector2[] = [];
    const flagSpots: Phaser.Math.Vector2[] = [];
    let goal: Phaser.Math.Vector2 | null = null;

    for (let r = 0; r < rows.length; r++) {
      const line: number[] = [];
      for (let c = 0; c < cols; c++) {
        const ch = at(r, c);
        const cx = c * TILE_SIZE + TILE_SIZE / 2;
        const bottom = (r + 1) * TILE_SIZE;
        let tile = -1;
        switch (ch) {
          case '#':
            tile = at(r - 1, c) === '#' ? TILE_DIRT : TILE_GRASS;
            break;
          case '=':
            tile = TILE_PLATFORM;
            break;
          case 'P':
            this.spawn.set(cx, bottom - 8);
            break;
          case 'B':
            bananas.push(new Phaser.Math.Vector2(cx, bottom - TILE_SIZE / 2));
            break;
          case 'E':
            enemySpots.push(new Phaser.Math.Vector2(cx, bottom - 6));
            break;
          case 'C':
            flagSpots.push(new Phaser.Math.Vector2(cx, bottom));
            break;
          case 'G':
            goal = new Phaser.Math.Vector2(cx, bottom);
            break;
        }
        line.push(tile);
      }
      data.push(line);
    }

    const map = this.make.tilemap({ data, tileWidth: TILE_SIZE, tileHeight: TILE_SIZE });
    const tileset = map.addTilesetImage('tiles')!;
    this.layer = map.createLayer(0, tileset, 0, 0) as Phaser.Tilemaps.TilemapLayer;
    this.layer.setCollision([TILE_DIRT, TILE_GRASS]);
    // One-way platforms: solid only on their top face.
    this.layer.forEachTile((t) => {
      if (t.index === TILE_PLATFORM) t.setCollision(false, false, true, false);
    });

    // Player
    this.player = new Player(this, this.spawn.x, this.spawn.y, this.controls);
    this.physics.add.collider(this.player.sprite, this.layer);

    // Bananas
    const bananaGroup = this.physics.add.staticGroup();
    for (const p of bananas) {
      const b = bananaGroup.create(p.x, p.y, 'banana') as Phaser.Physics.Arcade.Sprite;
      this.tweens.add({ targets: b, y: p.y - 3, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: (p.x * 7) % 600 });
    }
    this.bananasTotal = bananas.length;
    this.physics.add.overlap(this.player.sprite, bananaGroup, (_p, b) => this.collectBanana(b as Phaser.Physics.Arcade.Sprite));

    // Enemies
    this.enemies = this.physics.add.group();
    for (const p of enemySpots) {
      const e = this.physics.add.sprite(p.x, p.y, 'enemy');
      this.enemies.add(e);
      e.body.setSize(12, 10).setOffset(1, 2);
      e.setVelocityX(-ENEMY_SPEED);
    }
    this.physics.add.collider(this.enemies, this.layer);
    this.physics.add.overlap(this.player.sprite, this.enemies, (_p, e) => this.hitEnemy(e as ArcadeSprite));

    // Half heart drops (ITM-006): filled when blobs are stomped.
    this.halfHearts = this.physics.add.staticGroup();
    this.physics.add.overlap(this.player.sprite, this.halfHearts, (_p, h) => this.collectHalfHeart(h as Phaser.Physics.Arcade.Sprite));

    // Respawn flags (LVL-008, LVL-009)
    const flags = this.physics.add.staticGroup();
    for (const p of flagSpots) {
      const f = flags.create(p.x, p.y, 'respawn-flag') as Phaser.Physics.Arcade.Sprite;
      f.setOrigin(0.5, 1).refreshBody();
      f.setData('spawn', new Phaser.Math.Vector2(p.x, p.y - 8));
    }
    this.physics.add.overlap(this.player.sprite, flags, (_p, f) => this.touchFlag(f as Phaser.Physics.Arcade.Sprite));

    // Goal
    if (goal) {
      const flag = this.physics.add.staticImage(goal.x, goal.y, 'flag').setOrigin(0.5, 1).refreshBody();
      this.physics.add.overlap(this.player.sprite, flag, () => this.win());
    }

    return { width: map.widthInPixels, height: map.heightInPixels };
  }

  private updateEnemies() {
    for (const obj of this.enemies.getChildren()) {
      const e = obj as ArcadeSprite;
      if (!e.active) continue;
      const body = e.body;
      let dir = Math.sign(body.velocity.x) || -1;

      if (body.blocked.left) dir = 1;
      else if (body.blocked.right) dir = -1;
      else if (body.blocked.down) {
        // Turn around at ledges instead of walking off.
        const aheadX = dir > 0 ? body.right + 2 : body.left - 2;
        const below = this.layer.getTileAtWorldXY(aheadX, body.bottom + 2);
        if (!below || !below.collides) dir = -dir;
      }
      e.setVelocityX(dir * ENEMY_SPEED);
      e.setFlipX(dir > 0);
    }
  }

  private collectBanana(b: Phaser.Physics.Arcade.Sprite) {
    b.disableBody(true, true);
    this.bananasCollected++;
    this.updateHud();
    const sparkle = this.add.particles(b.x, b.y, 'dot', {
      speed: { min: 30, max: 80 },
      lifespan: 300,
      scale: { start: 1, end: 0 },
      tint: 0xffe135,
      emitting: false,
    });
    sparkle.explode(8);
    this.time.delayedCall(400, () => sparkle.destroy());
  }

  private hitEnemy(e: ArcadeSprite) {
    if (this.player.frozen || !e.active) return;
    const p = this.player.body;
    // A stomp is landing on top: falling, and either the player's middle is above the
    // enemy's top or the player's feet were above it at the start of this frame.
    const wasAbove = p.prev.y + p.height <= e.body.top + 4;
    const stomping = p.velocity.y > 0 && (p.center.y < e.body.top || wasAbove);
    if (stomping) {
      e.disableBody(true, false);
      this.tweens.add({ targets: e, scaleY: 0.2, alpha: 0, y: e.y + 4, duration: 200, onComplete: () => e.destroy() });
      this.player.bounce(PLAYER.stompBounce);
      this.cameras.main.shake(80, 0.004);
      this.dropHalfHeart(e.body.center.x, e.body.center.y); // ITM-006
    } else if (!this.isInvincible()) {
      this.hurt(e); // HLT-002, CMB-004
    }
  }

  get hearts() {
    return toHearts(this.halves);
  }

  private isInvincible() {
    return this.time.now < this.invincibleUntil;
  }

  /** HLT-002: a blob touch that isn't a stomp. */
  private hurt(e: ArcadeSprite) {
    this.halves = damage(this.halves, HEALTH.blobDamage);
    this.updateHud();
    if (this.halves === 0) return this.die(); // HLT-006: no knockback
    const p = this.player.body;
    const dx = p.center.x - e.body.center.x;
    const away = dx !== 0 ? Math.sign(dx) : this.player.visual.flipX ? 1 : -1; // HLT-003
    this.player.knockback(away * HEALTH.knockbackX, HEALTH.knockbackY);
    this.startInvincible();
    this.hurtFx();
  }

  /** HLT-005: dropped into a pit. */
  private fall() {
    this.halves = damage(this.halves, HEALTH.pitDamage);
    this.updateHud();
    if (this.halves === 0) return this.die();
    this.player.respawn(this.respawnPoint.x, this.respawnPoint.y); // DTH-004
    this.startInvincible();
    this.hurtFx();
  }

  private startInvincible() {
    this.invincibleUntil = this.time.now + HEALTH.invincibleTime;
  }

  /** FX-008 */
  private hurtFx() {
    this.cameras.main.shake(100, 0.006);
    this.cameras.main.flash(120, 255, 80, 80);
  }

  /** FX-008: blink while invincible. */
  private updateBlink() {
    if (this.player.frozen) return;
    const left = this.invincibleUntil - this.time.now;
    this.player.visual.setVisible(left <= 0 || Math.floor(left / HEALTH.blinkInterval) % 2 === 0);
  }

  /** DTH-003 / HLT-006: out of hearts. The level restarts from scratch. */
  private die() {
    if (this.player.frozen) return;
    this.player.frozen = true;
    this.player.visual.setVisible(false);
    this.cameras.main.shake(150, 0.01);
    this.cameras.main.flash(250, 255, 80, 80);
    this.time.delayedCall(600, () => this.scene.restart());
  }

  private dropHalfHeart(x: number, y: number) {
    const h = this.halfHearts.create(x, y, 'half-heart') as Phaser.Physics.Arcade.Sprite;
    this.tweens.add({ targets: h, y: y - 3, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.inOut' }); // FX-009
  }

  /** ITM-007 / ITM-008 / HLT-007 */
  private collectHalfHeart(h: Phaser.Physics.Arcade.Sprite) {
    if (this.player.frozen || !h.active || !canHeal(this.halves)) return;
    h.disableBody(true, true);
    this.halves = heal(this.halves, HEALTH.dropHeal);
    this.updateHud();
    const sparkle = this.add.particles(h.x, h.y, 'dot', {
      speed: { min: 30, max: 80 },
      lifespan: 300,
      scale: { start: 1, end: 0 },
      tint: 0xe53935,
      emitting: false,
    });
    sparkle.explode(8);
    this.time.delayedCall(400, () => sparkle.destroy());
  }

  /** LVL-009 / FX-010 */
  private touchFlag(f: Phaser.Physics.Arcade.Sprite) {
    if (this.player.frozen || this.activeFlag === f) return;
    this.activeFlag?.setTexture('respawn-flag');
    this.activeFlag = f;
    f.setTexture('respawn-flag-on');
    this.respawnPoint.copy(f.getData('spawn') as Phaser.Math.Vector2);
    this.tweens.add({ targets: f, scaleY: 1.4, duration: 100, yoyo: true });
  }

  private win() {
    if (this.finished) return;
    this.finished = true;
    this.player.frozen = true;
    this.player.visual.setVisible(true); // don't stay hidden mid-blink

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20, 'LEVEL COMPLETE!', {
        fontFamily: 'monospace',
        fontSize: '32px',
        fontStyle: 'bold',
        color: '#ffe135',
        stroke: '#5a3311',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(100);
    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, `Bananas: ${this.bananasCollected} / ${this.bananasTotal}\nPress R to play again`, {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4,
        align: 'center',
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(100);
  }

  private createBackground() {
    this.cameras.main.setBackgroundColor('#6ec6ff');
    const far = this.add.tileSprite(0, GAME_HEIGHT - 150, GAME_WIDTH, 120, 'hills').setOrigin(0).setScrollFactor(0);
    const near = this.add.tileSprite(0, GAME_HEIGHT - 110, GAME_WIDTH, 110, 'hills-near').setOrigin(0).setScrollFactor(0);
    this.bgLayers.push({ sprite: far, factor: 0.15 }, { sprite: near, factor: 0.35 });
    for (let i = 0; i < 12; i++) {
      this.add.image(i * 180 + 40, 30 + ((i * 53) % 80), 'cloud').setScrollFactor(0.1 + (i % 3) * 0.05);
    }
  }

  private createHud() {
    this.add.image(12, 12, 'banana').setOrigin(0).setScrollFactor(0).setDepth(100).setScale(1.5);
    this.bananaText = this.add
      .text(34, 12, '', { fontFamily: 'monospace', fontSize: '14px', color: '#ffffff', stroke: '#000000', strokeThickness: 4 })
      .setScrollFactor(0)
      .setDepth(100);
    // UI-007: hearts, top-right.
    for (let i = 0; i < HEALTH.maxHearts; i++) {
      const x = GAME_WIDTH - 12 - (HEALTH.maxHearts - i) * 11 + 1;
      this.heartIcons.push(this.add.image(x, 14, 'heart-full').setOrigin(0).setScrollFactor(0).setDepth(100).setScale(1.2));
    }
    this.updateHud();
  }

  private updateHud() {
    this.bananaText.setText(`${this.bananasCollected} / ${this.bananasTotal}`);
    this.heartIcons.forEach((icon, i) => icon.setTexture(`heart-${heartIcon(this.halves, i)}`));
  }
}
