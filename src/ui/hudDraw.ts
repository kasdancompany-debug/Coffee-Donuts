import Phaser from 'phaser';
import { NarrativeTheme } from './narrativeTheme';
import { CozyPalette } from './visualTheme';

/**
 * Top HUD card — warm paper, maple pinstripe, soft depth (premium menu-board feel).
 */
export function drawHudCardFace(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;

  g.fillStyle(0x1a1410, 0.1);
  g.fillRoundedRect(left + 3, top + 8, w - 6, h, r);

  g.fillStyle(0xfaf6f0, 0.98);
  g.fillRoundedRect(left, top, w, h, r);

  g.fillStyle(NarrativeTheme.paperDeep, 0.07);
  g.fillRoundedRect(left + 3, top + 3, w - 6, (h * 0.4) | 0, r - 2);

  g.fillStyle(CozyPalette.mapleAmber, 0.5);
  g.fillRoundedRect(left + 18, top + 10, w - 36, 3, 1);

  g.lineStyle(1.5, CozyPalette.honeyWood, 0.42);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.5);
  g.beginPath();
  g.moveTo(left + r + 4, top + 3);
  g.lineTo(left + w - r - 4, top + 3);
  g.strokePath();

  g.lineStyle(1, NarrativeTheme.woodLight, 0.22);
  g.beginPath();
  g.moveTo(left + r + 4, top + h - 3);
  g.lineTo(left + w - r - 4, top + h - 3);
  g.strokePath();
}
