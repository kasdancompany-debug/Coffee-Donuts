import Phaser from 'phaser';
import { Depth } from '../../config/constants';
import { Fonts } from '../../ui/narrativeTheme';
import { StyleTokens } from '../../ui/styleTokens';

export type CafeSignageVariant = 'creamOnWood' | 'etchedDark' | 'door';

/**
 * Handcrafted in-world labels — serif, letter-spaced; reads like painted café signage.
 */
export function addCafeSignageLabel(
  scene: Phaser.Scene,
  x: number,
  y: number,
  text: string,
  variant: CafeSignageVariant,
  opts?: { size?: string; depth?: number; alpha?: number }
): Phaser.GameObjects.Text {
  const depth = opts?.depth ?? Depth.cafeLabels;
  const size = opts?.size ?? '12px';
  const alpha = opts?.alpha ?? 1;

  const cream = '#f5ede4';
  const ink = StyleTokens.text.bodyInkStr;
  const mist = '#e8d4bf';

  if (variant === 'creamOnWood') {
    return scene.add
      .text(x, y, text, {
        fontFamily: Fonts.display,
        fontSize: size,
        color: cream,
        letterSpacing: 0.75,
      })
      .setDepth(depth)
      .setAlpha(alpha)
      .setShadow(0, 2, '#1a1410', 6, false, true);
  }

  if (variant === 'etchedDark') {
    return scene.add
      .text(x, y, text, {
        fontFamily: Fonts.body,
        fontSize: size,
        color: ink,
        letterSpacing: 0.35,
      })
      .setDepth(depth)
      .setAlpha(alpha)
      .setShadow(0, 1, '#f8f2ea', 2, false, false);
  }

  return scene.add
    .text(x, y, text, {
      fontFamily: Fonts.body,
      fontSize: size,
      color: mist,
      letterSpacing: 0.45,
    })
    .setDepth(depth)
    .setAlpha(alpha * 0.95)
    .setShadow(0, 1, '#1a1410', 5, false, true);
}
