import Phaser from 'phaser';
import type { CafeLayoutBounds } from './cafeTypes';
import { renderCafeInterior } from './cafeVisuals';

export type { CafeLayoutBounds };

/**
 * Café layout entry — delegates drawing to `cafeVisuals` (single place to swap art).
 * Interaction rectangles are unchanged from the original slice.
 */
export function drawCafePlaceholder(scene: Phaser.Scene, world: Phaser.Geom.Rectangle): CafeLayoutBounds {
  return renderCafeInterior(scene, world);
}
