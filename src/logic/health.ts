import { HEALTH } from '../config';

/**
 * Phaser-free heart math (spec 0001). Health is stored as a whole number of half hearts
 * so 0.5 steps never drift.
 */
export const MAX_HALVES = HEALTH.maxHearts * 2;

export const toHalves = (hearts: number) => Math.round(hearts * 2);
export const toHearts = (halves: number) => halves / 2;

/** HLT-002 / HLT-005: lose hearts, never below 0. */
export function damage(halves: number, hearts: number) {
  return Math.max(0, halves - toHalves(hearts));
}

/** HLT-001 / HLT-007: gain hearts, never above the max. */
export function heal(halves: number, hearts: number) {
  return Math.min(MAX_HALVES, halves + toHalves(hearts));
}

/** ITM-008: a half heart can only be picked up below full hearts. */
export const canHeal = (halves: number) => halves < MAX_HALVES;

/** UI-007: icon for heart slot `i` (0-based): full, half or empty. */
export function heartIcon(halves: number, i: number): 'full' | 'half' | 'empty' {
  const left = halves - i * 2;
  return left >= 2 ? 'full' : left === 1 ? 'half' : 'empty';
}
