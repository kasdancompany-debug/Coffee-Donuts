import Phaser from 'phaser';
import { NarrativeTheme } from '../narrativeTheme';
import { StyleTokens as S } from '../styleTokens';

const EXTRA_SHADOW_LAYERS = [
  { dy: 14, a: S.shadow.dialogueLift[0], inset: 1 },
  { dy: 8, a: S.shadow.dialogueLift[1], inset: 0 },
  { dy: 4, a: S.shadow.dialogueLift[2], inset: 0 },
];

/**
 * Layered drop shadow for dialogue panel — slightly deeper than generic HUD shadow.
 */
export function drawDialoguePanelShadow(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  for (const layer of EXTRA_SHADOW_LAYERS) {
    g.fillStyle(S.shadow.base, layer.a);
    g.fillRoundedRect(left + layer.inset, top + layer.dy, w - layer.inset * 2, h, r);
  }
}

/**
 * Warm paper fill + faux fibers (soft bands) + wood frame — “stationery” feel.
 */
export function drawDialoguePaperFace(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;

  g.fillStyle(NarrativeTheme.paper, 1);
  g.fillRoundedRect(left, top, w, h, r);

  g.fillStyle(NarrativeTheme.paperDeep, 0.12);
  const bandH = Math.max(14, Math.floor(h / 9));
  for (let i = 0; i < 6; i++) {
    g.fillRect(left + 6, top + 10 + i * bandH, w - 12, 2);
  }

  g.fillStyle(S.primary.cream, 0.22);
  g.fillRoundedRect(left + 3, top + 3, w - 6, h * 0.22, r - 2);

  g.lineStyle(2.2, NarrativeTheme.woodLight, 0.88);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.38);
  g.beginPath();
  g.moveTo(left + r + 5, top + 4);
  g.lineTo(left + w - r - 5, top + 4);
  g.strokePath();

  g.lineStyle(1, NarrativeTheme.woodDark, 0.18);
  g.beginPath();
  g.moveTo(left + r + 4, top + h - 4);
  g.lineTo(left + w - r - 4, top + h - 4);
  g.strokePath();
}

/** Warmer rose-cream paper — memory / dreamlike dialogue (concept: candlelit intimacy) */
export function drawMemoryDialoguePaperFace(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;

  g.fillStyle(S.memory.dialoguePaper, 1);
  g.fillRoundedRect(left, top, w, h, r);

  g.fillStyle(S.memory.dialoguePaperBand, 0.1);
  const bandH = Math.max(16, Math.floor(h / 8));
  for (let i = 0; i < 5; i++) {
    g.fillRect(left + 8, top + 12 + i * bandH, w - 16, 2);
  }

  g.fillStyle(S.primary.cream, 0.35);
  g.fillRoundedRect(left + 4, top + 4, w - 8, h * 0.24, r - 2);

  g.lineStyle(2, S.memory.dialogueFrame, 0.75);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.32);
  g.beginPath();
  g.moveTo(left + r + 5, top + 4);
  g.lineTo(left + w - r - 5, top + 4);
  g.strokePath();
}
