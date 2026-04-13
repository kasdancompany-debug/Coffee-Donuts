/**
 * Cozy narrative UI — **derived from** `styleTokens.ts` (concept art tone).
 * All Phaser UI should pull colors/typography from here for cohesion.
 *
 * **World / placeholder art direction:** see `src/art/artDirection.ts` (café palette, memory
 * scenes, texture keys). UI stays here; environment + sprites stay there.
 */

import { StyleTokens as S } from './styleTokens';

/** UI token mirror for Phaser — values come from `StyleTokens` (single source of truth). */
export const NarrativeTheme = {
  ink: S.text.bodyInk,
  inkStr: S.text.bodyInkStr,
  paper: S.ui.panelPaper,
  paperDeep: S.ui.panelPaperDeep,
  paperMuted: S.ui.panelPaperMuted,
  wood: S.ui.wood,
  woodDark: S.ui.woodDark,
  woodLight: S.ui.woodLight,
  accent: S.ui.buttonPrimary,
  accentDeep: S.ui.buttonPrimaryDeep,
  sepia: S.text.sepiaInk,
  sepiaStr: S.text.sepiaStr,
  veil: S.ui.veil,
  sage: S.ui.sage,
} as const;

export const Fonts = {
  display: S.fonts.display,
  body: S.fonts.body,
} as const;

const SHADOW_LAYERS = [
  { dy: 10, a: S.shadow.lift[0], inset: 0 },
  { dy: 6, a: S.shadow.lift[1], inset: 0 },
  { dy: 3, a: S.shadow.lift[2], inset: 0 },
];

/**
 * Full-screen dialogue dimmer — **Canvas-safe** (Phaser Canvas ignores `fillGradientStyle`).
 * WebGL could use gradients; we keep layered solids so Simple Browser / Canvas still render.
 */
export function drawVeilOverlay(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(S.ui.veil, 0.82);
  g.fillRect(0, 0, w, h);
  g.fillStyle(S.ui.veilLower, 0.35);
  g.fillRect(0, h * 0.45, w, h * 0.55);
}

/**
 * Memory dialogue — warmer, softer, slightly “muffled” (darker mid, rose edge falloff).
 */
export function drawMemoryVeilOverlay(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(0x1f1410, 0.72);
  g.fillRect(0, 0, w, h);
  g.fillStyle(0x2a1814, 0.38);
  g.fillRect(0, h * 0.35, w, h * 0.65);
  g.fillStyle(0x3d2420, 0.22);
  g.fillEllipse(w * 0.5, h * 0.52, w * 0.85, h * 0.65);
}

/**
 * Soft stacked “lift” shadow behind rounded panels (no GPU blur — layered fills).
 */
export function drawSoftPanelShadow(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  for (const layer of SHADOW_LAYERS) {
    g.fillStyle(S.shadow.base, layer.a);
    g.fillRoundedRect(left + layer.inset, top + layer.dy, w - layer.inset * 2, h, r);
  }
}

/** Paper face + wood frame + inner highlight (hand-touched edge). */
export function drawPaperPanel(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;

  g.fillStyle(S.ui.panelPaper, 1);
  g.fillRoundedRect(left, top, w, h, r);

  g.lineStyle(2, S.ui.woodLight, 0.85);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.35);
  g.beginPath();
  g.moveTo(left + r + 4, top + 3);
  g.lineTo(left + w - r - 4, top + 3);
  g.strokePath();
}

/** Secondary surface — buttons, chips */
export function drawPaperButtonFace(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number,
  opts: { primary?: boolean; pressed?: boolean }
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  const fill = opts.primary ? S.ui.buttonPrimary : S.ui.panelPaperMuted;
  const topLight = opts.primary ? 0xd9b896 : 0xf9f3ea;

  g.fillStyle(fill, opts.pressed ? 0.92 : 1);
  g.fillRoundedRect(left, top, w, h, r);

  g.lineStyle(2, opts.primary ? S.ui.buttonPrimaryDeep : S.ui.woodLight, 0.9);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, topLight, opts.primary ? 0.45 : 0.5);
  g.beginPath();
  g.moveTo(left + r, top + 2);
  g.lineTo(left + w - r, top + 2);
  g.strokePath();
}

export const Motion = {
  panelIn: { duration: 480, ease: 'Cubic.easeOut' as const },
  /** Memory scene — unhurried panel rise */
  memoryPanelIn: { duration: 620, ease: 'Sine.easeOut' as const },
  panelOut: { duration: 320, ease: 'Cubic.easeIn' as const },
  buttonHover: { duration: 120, ease: 'Sine.easeOut' as const },
  statFloat: { duration: 2100, ease: 'Sine.easeOut' as const },
};
