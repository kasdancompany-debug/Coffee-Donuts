import Phaser from 'phaser';
import { CozyButtonTheme, type CozyButtonPaintState, type CozyButtonVariant } from './cozyButtonTheme';

/** Layered drop shadow under a rounded control (no GPU blur). */
export function drawCozyButtonDropShadow(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  const T = CozyButtonTheme;
  for (const layer of T.shadowLayers) {
    g.fillStyle(T.shadow, layer.alpha);
    g.fillRoundedRect(left + layer.inset, top + layer.dy, w - layer.inset * 2, h, r);
  }
}

function fillForVariant(variant: CozyButtonVariant, state: CozyButtonPaintState): number {
  const T = CozyButtonTheme;
  if (variant === 'primary') {
    if (state === 'pressed') return T.maplePressed;
    if (state === 'hover') return T.mapleLight;
    return T.maple;
  }
  if (state === 'pressed') return T.creamPressed;
  if (state === 'hover') return T.creamLight;
  return T.cream;
}

function strokeForVariant(variant: CozyButtonVariant, state: CozyButtonPaintState): { w: number; c: number } {
  const T = CozyButtonTheme;
  if (variant === 'primary') {
    return {
      w: state === 'hover' ? 2.5 : 2,
      c: state === 'pressed' ? T.mapleDeep : T.mapleDeep,
    };
  }
  return {
    w: state === 'hover' ? 2.5 : 2,
    c: state === 'pressed' ? T.woodDeep : T.woodLight,
  };
}

/**
 * Single face: warm fill, wood rim, subtle inset top highlight + bottom shade.
 */
export function paintCozyButtonFace(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number,
  variant: CozyButtonVariant,
  state: CozyButtonPaintState
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  const T = CozyButtonTheme;

  g.fillStyle(fillForVariant(variant, state), 1);
  g.fillRoundedRect(left, top, w, h, r);

  const st = strokeForVariant(variant, state);
  g.lineStyle(st.w, st.c, 0.92);
  g.strokeRoundedRect(left, top, w, h, r);

  const hi = state === 'pressed' ? 0.22 : 0.42;
  g.lineStyle(1, 0xfff9f2, hi);
  g.beginPath();
  g.moveTo(left + r + 2, top + 3);
  g.lineTo(left + w - r - 2, top + 3);
  g.strokePath();

  g.lineStyle(1, T.shadow, state === 'pressed' ? 0.28 : 0.18);
  g.beginPath();
  g.moveTo(left + r + 2, top + h - 3);
  g.lineTo(left + w - r - 2, top + h - 3);
  g.strokePath();

  if (variant === 'primary') {
    g.fillStyle(0xfff9f0, state === 'hover' ? 0.14 : 0.1);
    g.fillRoundedRect(left + 3, top + 4, w - 6, (h * 0.38) | 0, Math.max(2, r - 3));
    g.fillStyle(0xffffff, 0.06);
    g.fillEllipse(left + w * 0.5, top + h * 0.28, w * 0.55, h * 0.22);
  }

  if (variant === 'secondary' && state === 'rest') {
    g.fillStyle(0xffffff, 0.07);
    g.fillRoundedRect(left + 2, top + 2, w - 4, (h * 0.45) | 0, r - 2);
  }
}

/** Non-interactive “prompt chip” — same materials, softer shadow (interaction hints). */
export function drawCozyPromptPlate(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number
): void {
  const left = cx - w / 2;
  const top = cy - h / 2;
  const T = CozyButtonTheme;
  g.fillStyle(T.shadow, 0.1);
  g.fillRoundedRect(left + 1, top + 4, w - 2, h, r);

  g.fillStyle(T.creamLight, 0.98);
  g.fillRoundedRect(left, top, w, h, r);

  g.lineStyle(1.5, T.woodLight, 0.75);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.35);
  g.beginPath();
  g.moveTo(left + r + 3, top + 3);
  g.lineTo(left + w - r - 3, top + 3);
  g.strokePath();

  g.lineStyle(1, T.shadow, 0.12);
  g.beginPath();
  g.moveTo(left + r + 3, top + h - 3);
  g.lineTo(left + w - r - 3, top + h - 3);
  g.strokePath();
}
