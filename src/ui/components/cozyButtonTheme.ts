/**
 * Handcrafted button tokens — aligned with `StyleTokens` maple / cream / wood.
 */

import { StyleTokens } from '../styleTokens';

const P = StyleTokens.primary;

export const CozyButtonTheme = {
  radius: 13,
  radiusLg: 15,
  /** Padding inside button around label */
  padX: 18,
  padY: 13,
  /** Extra hit area beyond drawn size */
  hitSlopX: 14,
  hitSlopY: 12,
  /** Outer shadow */
  shadowLayers: [
    { dy: 11, alpha: 0.15, inset: 0 },
    { dy: 6, alpha: 0.1, inset: 0 },
    { dy: 2, alpha: 0.06, inset: 0 },
  ],
  /** Maple / honey primary */
  maple: P.mapleAmber,
  mapleLight: P.mapleGlow,
  mapleDeep: 0xa67b4f,
  maplePressed: 0xc49a6c,
  /** Cream secondary */
  cream: 0xf2e8dc,
  creamLight: 0xfaf4ec,
  creamPressed: 0xe5d8c8,
  /** Ink on light fills */
  ink: 0x2a211c,
  inkMuted: 0x4a3a32,
  /** Wood frame */
  wood: StyleTokens.ui.wood,
  woodLight: StyleTokens.ui.woodLight,
  woodDeep: StyleTokens.ui.woodDark,
  shadow: StyleTokens.shadow.base,
} as const;

export type CozyButtonVariant = 'primary' | 'secondary';

export type CozyButtonPaintState = 'rest' | 'hover' | 'pressed';
