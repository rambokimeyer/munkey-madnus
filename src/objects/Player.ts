import Phaser from 'phaser';
import { PLAYER } from '../config';
import { Controls } from './Controls';

/**
 * The player. The physics body is an invisible sprite; what you see is a
 * separate image that follows it. That lets the image squash and stretch
 * without changing the size of the hitbox.
 */
export class Player {
  readonly sprite: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  readonly visual: Phaser.GameObjects.Image;

  frozen = false;

  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private isJumping = false;
  private wasOnGround = false;
  private lastFallSpeed = 0;
  private dust: Phaser.GameObjects.Particles.ParticleEmitter;

  constructor(private scene: Phaser.Scene, x: number, y: number, private controls: Controls) {
    this.sprite = scene.physics.add.sprite(x, y, 'player');
    this.sprite.setVisible(false);
    this.sprite.body.setSize(10, 14).setOffset(2, 2);

    this.visual = scene.add.image(x, y, 'player').setOrigin(0.5, 1).setDepth(10);

    this.dust = scene.add.particles(0, 0, 'dot', {
      speed: { min: 20, max: 60 },
      angle: { min: 200, max: 340 },
      lifespan: 300,
      scale: { start: 1, end: 0 },
      tint: 0xe0d0b0,
      emitting: false,
    });
    this.dust.setDepth(9);

    // Move the picture to the body after physics has run each frame.
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.syncVisual, this);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.syncVisual, this);
    });
  }

  get body() {
    return this.sprite.body;
  }

  update(delta: number) {
    const body = this.body;
    if (this.frozen) {
      body.setVelocity(0, 0);
      return;
    }

    const dt = delta / 1000;
    const c = this.controls;
    const onGround = body.blocked.down;

    // --- Horizontal movement with acceleration ---
    const dir = (c.right ? 1 : 0) - (c.left ? 1 : 0);
    let vx = body.velocity.x;
    if (dir !== 0) {
      let accel = onGround ? PLAYER.groundAccel : PLAYER.airAccel;
      // Turn around faster than speeding up, so changing direction feels snappy.
      if (Math.sign(vx) === -dir) accel *= 2;
      vx = Phaser.Math.Clamp(vx + dir * accel * dt, -PLAYER.maxSpeed, PLAYER.maxSpeed);
      this.visual.setFlipX(dir < 0);
    } else {
      const decel = (onGround ? PLAYER.groundDecel : PLAYER.airDecel) * dt;
      vx = Math.abs(vx) <= decel ? 0 : vx - Math.sign(vx) * decel;
    }
    body.setVelocityX(vx);

    // --- Landing ---
    if (onGround && !this.wasOnGround) {
      this.isJumping = false;
      if (this.lastFallSpeed > 150) {
        this.squash(1.3, 0.7);
        this.dust.explode(6, body.center.x, body.bottom);
      }
    }

    // --- Coyote time and jump buffering ---
    this.coyoteTimer = onGround ? PLAYER.coyoteTime : this.coyoteTimer - delta;
    this.jumpBufferTimer = c.jumpPressed ? PLAYER.jumpBufferTime : this.jumpBufferTimer - delta;

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      body.setVelocityY(-PLAYER.jumpVelocity);
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
      this.isJumping = true;
      this.squash(0.75, 1.3);
      this.dust.explode(4, body.center.x, body.bottom);
    }

    // --- Variable jump height: let go early for a short hop ---
    if (this.isJumping && !c.jumpHeld && body.velocity.y < 0) {
      body.setVelocityY(body.velocity.y * PLAYER.jumpCutMultiplier);
      this.isJumping = false;
    }

    if (body.velocity.y > PLAYER.maxFallSpeed) body.setVelocityY(PLAYER.maxFallSpeed);

    this.wasOnGround = onGround;
    this.lastFallSpeed = body.velocity.y;
  }

  /** Bounce upwards, e.g. after stomping an enemy. */
  bounce(speed: number) {
    this.body.setVelocityY(-speed);
    this.isJumping = this.controls.jumpHeld; // holding jump gives a higher bounce
    this.squash(0.8, 1.2);
  }

  /** HLT-003: pushed by a hurt. The player keeps control. */
  knockback(vx: number, vy: number) {
    this.body.setVelocity(vx, -vy);
    this.isJumping = false;
  }

  respawn(x: number, y: number) {
    this.sprite.setPosition(x, y);
    this.body.reset(x, y);
    this.visual.setScale(1).setFlipX(false);
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.isJumping = false;
  }

  private squash(sx: number, sy: number) {
    this.scene.tweens.killTweensOf(this.visual);
    this.visual.setScale(sx, sy);
    this.scene.tweens.add({ targets: this.visual, scaleX: 1, scaleY: 1, duration: 160, ease: 'Quad.out' });
  }

  private syncVisual() {
    this.visual.setPosition(this.body.center.x, this.body.bottom);
  }
}
