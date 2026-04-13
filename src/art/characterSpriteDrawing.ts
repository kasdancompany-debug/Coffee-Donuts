import Phaser from 'phaser';
import { CozyPalette } from '../ui/visualTheme';
import { StyleTokens } from '../ui/styleTokens';
import { NorthernCafePalette } from './artDirection';

/**
 * Procedural top-down “paper doll” silhouettes — swap with atlas frames later using the same keys.
 * Bodies use soft rounded shapes + elliptical grounding shadow (not plain circles).
 */

const P = NorthernCafePalette;
const C = CozyPalette;

export interface NpcSpritePalette {
  hair: number;
  skin: number;
  coat: number;
  pants: number;
  accent: number;
}

export const NPC_PALETTES: Record<string, NpcSpritePalette> = {
  c1: {
    hair: 0x6b4030,
    skin: 0xf0d9c8,
    coat: P.npcWarm,
    pants: 0x4a3a36,
    accent: 0xc2786b,
  },
  c2: {
    hair: 0x2c2a32,
    skin: 0xf2e0d4,
    coat: P.npcCool,
    pants: 0x3d4a52,
    accent: 0x8a9caf,
  },
  c3: {
    hair: 0x4a3548,
    skin: 0xedd8cc,
    coat: P.npcPlum,
    pants: 0x3a3038,
    accent: 0xd4a574,
  },
};

/** Li Hua — apron + sage cardigan, readable from above (ground shadow drawn at runtime). */
export function rasterizePlayerTopDown(g: Phaser.GameObjects.Graphics, W: number, _H: number): void {
  const cx = W / 2;

  g.fillStyle(P.playerCardigan, 1);
  g.fillRoundedRect(5, 13, 22, 16, 6);

  g.fillStyle(P.playerCardiganLight, 0.65);
  g.fillRoundedRect(6, 14, 9, 12, 4);

  g.fillStyle(0x5a4a3e, 1);
  g.fillRoundedRect(cx - 8, 4, 16, 12, 5);

  g.fillStyle(0xf4e8dc, 0.95);
  g.fillEllipse(cx, 11, 9, 8);
  g.fillStyle(0xfff5ec, 0.35);
  g.fillEllipse(cx - 2, 10, 3, 2);

  g.fillStyle(P.playerCardigan, 1);
  g.fillRoundedRect(4, 11, 8, 7, 3);
  g.fillRoundedRect(W - 12, 11, 8, 7, 3);

  g.fillStyle(P.playerApronShadow, 0.95);
  g.fillRoundedRect(9, 17, 14, 13, 4);

  g.fillStyle(P.playerApron, 1);
  g.fillRoundedRect(10, 18, 12, 11, 3);
  g.fillStyle(0xffffff, 0.12);
  g.fillRect(11, 19, 4, 2);

  g.fillStyle(C.mapleAmber, 0.9);
  g.fillRect(cx - 1, 19, 2, 9);

  g.fillStyle(C.roseDusty, 0.95);
  g.fillRoundedRect(cx - 3, 22, 6, 4, 2);

  g.lineStyle(1.5, StyleTokens.text.bodyInk, 0.5);
  g.strokeRoundedRect(5, 13, 22, 16, 6);
  g.lineStyle(1, C.oliveDeep, 0.4);
  g.strokeRoundedRect(10, 18, 12, 11, 3);
}

/** Guest — coat silhouette varies by palette (ground shadow drawn at runtime). */
export function rasterizeNpcTopDown(g: Phaser.GameObjects.Graphics, W: number, _H: number, pal: NpcSpritePalette): void {
  const cx = W / 2;

  g.fillStyle(pal.hair, 1);
  g.fillRoundedRect(cx - 8, 3, 16, 11, 5);

  g.fillStyle(pal.skin, 1);
  g.fillEllipse(cx, 11, 9, 8);
  g.fillStyle(0xfff5ec, 0.28);
  g.fillEllipse(cx - 2, 10, 3, 2);

  g.fillStyle(pal.coat, 1);
  g.fillRoundedRect(4, 12, 24, 15, 6);

  g.fillStyle(pal.coat, 0.85);
  g.fillRoundedRect(3, 20, 10, 10, 3);
  g.fillRoundedRect(W - 13, 20, 10, 10, 3);

  g.fillStyle(pal.pants, 1);
  g.fillRoundedRect(7, 24, 18, 6, 3);

  g.fillStyle(pal.accent, 0.95);
  g.fillRoundedRect(cx - 5, 15, 10, 3, 2);

  g.lineStyle(1.5, StyleTokens.primary.espresso, 0.42);
  g.strokeRoundedRect(4, 12, 24, 15, 6);
  g.lineStyle(1, pal.accent, 0.35);
  g.lineBetween(cx - 6, 18, cx + 6, 18);
}
