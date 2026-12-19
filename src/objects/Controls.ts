import Phaser from 'phaser';

/**
 * Reads keyboard and gamepad together, so the rest of the game only asks
 * "is left held?" or "was jump just pressed?".
 */
export class Controls {
  left = false;
  right = false;
  jumpHeld = false;
  jumpPressed = false;

  private keys: Record<string, Phaser.Input.Keyboard.Key>;
  private padJumpWasDown = false;

  constructor(private scene: Phaser.Scene) {
    const kb = scene.input.keyboard!;
    this.keys = kb.addKeys('LEFT,RIGHT,UP,A,D,W,SPACE,Z') as Record<string, Phaser.Input.Keyboard.Key>;
  }

  update() {
    const k = this.keys;
    const pad = this.scene.input.gamepad?.pad1;

    const stickX = pad ? pad.leftStick.x : 0;
    const padLeft = !!pad && (pad.left || stickX < -0.3);
    const padRight = !!pad && (pad.right || stickX > 0.3);
    const padJump = !!pad && pad.A;

    this.left = k.LEFT.isDown || k.A.isDown || padLeft;
    this.right = k.RIGHT.isDown || k.D.isDown || padRight;
    this.jumpHeld = k.SPACE.isDown || k.UP.isDown || k.W.isDown || k.Z.isDown || padJump;

    const JD = Phaser.Input.Keyboard.JustDown;
    this.jumpPressed =
      JD(k.SPACE) || JD(k.UP) || JD(k.W) || JD(k.Z) || (padJump && !this.padJumpWasDown);
    this.padJumpWasDown = padJump;
  }
}
