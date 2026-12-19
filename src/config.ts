// Game-wide constants. Tweak these to change the feel of the game.

/** Internal resolution. The game is drawn at this size, then scaled to fit the screen. */
export const GAME_WIDTH = 640;
export const GAME_HEIGHT = 360;

export const TILE_SIZE = 16;
export const GRAVITY = 900;

/** Player movement tuning. Speeds are pixels per second; times are milliseconds. */
export const PLAYER = {
  maxSpeed: 160,
  groundAccel: 1400,
  airAccel: 900,
  groundDecel: 1800,
  airDecel: 500,
  jumpVelocity: 330,
  /** When jump is released early, upward speed is multiplied by this (variable jump height). */
  jumpCutMultiplier: 0.45,
  maxFallSpeed: 450,
  /** Jump still works this long after walking off a ledge. */
  coyoteTime: 90,
  /** A jump pressed this long before landing still happens. */
  jumpBufferTime: 120,
  /** Upward bounce after stomping an enemy. */
  stompBounce: 260,
};

export const ENEMY_SPEED = 40;
