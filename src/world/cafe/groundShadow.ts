import Phaser from 'phaser';

/** Soft oval grounding shadow — reads as contact without hard edges */
export function drawSoftGroundShadow(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  rw: number,
  rh: number,
  alpha = 0.2
): void {
  g.fillStyle(0x1a1410, alpha);
  g.fillEllipse(cx, cy, rw, rh);
}
