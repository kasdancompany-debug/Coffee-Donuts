import Phaser from 'phaser';
import { NorthernCafePalette } from '../../art/artDirection';
import { CozyPalette } from '../../ui/visualTheme';
import { CafeDepth } from './cafeDepth';
import { drawSoftGroundShadow } from './groundShadow';
import type { CafeFurnitureZones } from './drawFurniture';

const P = NorthernCafePalette;
const C = CozyPalette;

export function drawGroundShadows(
  scene: Phaser.Scene,
  zones: CafeFurnitureZones,
  coffeeMy: number
): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.groundShadow);
  const { photoZone, doorZone, coffeeMachineZone } = zones;
  const mx = coffeeMachineZone.x;
  const my = coffeeMy;

  drawSoftGroundShadow(g, photoZone.x + photoZone.width / 2, photoZone.y + photoZone.height + 4, 58, 18, 0.22);
  drawSoftGroundShadow(g, doorZone.x + doorZone.width / 2, doorZone.y + doorZone.height + 3, 112, 22, 0.2);
  drawSoftGroundShadow(g, mx + 34, my + coffeeMachineZone.height + 6, 76, 20, 0.24);
  drawSoftGroundShadow(g, 568, 188, 48, 14, 0.18);
  drawSoftGroundShadow(g, 684, 212, 36, 12, 0.17);
  drawSoftGroundShadow(g, 412, 438, 140, 36, 0.14);

  return g;
}

export function drawRug(scene: Phaser.Scene, world: Phaser.Geom.Rectangle): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.rug);
  const wx = world.x;
  const wy = world.y;

  g.fillStyle(0xc9a892, 0.5);
  g.fillRoundedRect(wx + 268, wy + 312, 288, 128, 16);
  g.fillStyle(0xdcc4b0, 0.12);
  g.fillRoundedRect(wx + 280, wy + 324, 264, 96, 12);
  g.lineStyle(2, 0x8b6b52, 0.38);
  g.strokeRoundedRect(wx + 268, wy + 312, 288, 128, 16);
  g.lineStyle(1, C.mapleGlow, 0.28);
  g.strokeRoundedRect(wx + 276, wy + 320, 272, 112, 12);

  return g;
}

/** Wall-mounted décor — menu, chalkboard, extra frame, shelves */
export function drawWallMounted(scene: Phaser.Scene, world: Phaser.Geom.Rectangle): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.wallMounted);
  const wx = world.x;
  const wy = world.y;

  g.fillStyle(0x5c4a3e, 1);
  g.fillRoundedRect(wx + 458, wy + 28, 102, 72, 4);
  g.fillStyle(0xf0e8dc, 0.92);
  g.fillRoundedRect(wx + 464, wy + 34, 90, 58, 2);
  g.lineStyle(1, P.wallTrimSoft, 0.5);
  for (let i = 0; i < 5; i++) {
    g.lineBetween(wx + 470, wy + 44 + i * 10, wx + 548, wy + 44 + i * 10);
  }
  g.fillStyle(P.counterWood, 0.9);
  g.fillRect(wx + 472, wy + 88, 28, 8);

  g.fillStyle(0x2e2824, 1);
  g.fillRoundedRect(wx + 592, wy + 36, 118, 78, 4);
  g.lineStyle(2, 0x4a3a32, 0.9);
  g.strokeRoundedRect(wx + 592, wy + 36, 118, 78, 4);
  g.fillStyle(0xe8dcc8, 0.35);
  g.lineStyle(1, 0xd8cfc4, 0.4);
  g.lineBetween(wx + 604, wy + 52, wx + 688, wy + 48);
  g.lineBetween(wx + 608, wy + 68, wx + 672, wy + 64);
  g.lineBetween(wx + 600, wy + 88, wx + 680, wy + 92);
  g.fillStyle(0xffffff, 0.12);
  g.fillCircle(wx + 648, wy + 58, 3);

  g.fillStyle(P.frameWood, 1);
  g.fillRoundedRect(wx + 178, wy + 42, 52, 44, 3);
  g.fillStyle(C.borealCool, 0.25);
  g.fillRoundedRect(wx + 184, wy + 48, 40, 32, 2);

  g.fillStyle(0x6b5348, 1);
  g.fillRect(wx + 628, wy + 22, 118, 8);
  g.fillStyle(P.counterWood, 1);
  for (let s = 0; s < 3; s++) {
    g.fillRect(wx + 632 + s * 36, wy + 24, 32, 4);
  }
  g.fillStyle(0xd8cfc4, 0.85);
  g.fillCircle(wx + 646, wy + 18, 4);
  g.fillCircle(wx + 682, wy + 18, 4);
  g.fillCircle(wx + 718, wy + 18, 4);

  return g;
}

/** Counter-top clutter — pastry case, mugs */
export function drawSurfaceProps(scene: Phaser.Scene): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.surface);

  g.fillStyle(0x8a9caf, 0.35);
  g.fillEllipse(568, 154, 52, 22);
  g.lineStyle(2, 0xc9b89a, 0.55);
  g.strokeEllipse(568, 154, 52, 22);
  g.fillStyle(0xd4a574, 0.55);
  g.fillCircle(560, 150, 8);
  g.fillCircle(576, 152, 7);
  g.fillStyle(0x8b6b52, 0.5);
  g.fillEllipse(568, 162, 48, 8);

  g.fillStyle(0xe8dcc8, 0.95);
  g.fillCircle(378, 148, 7);
  g.fillCircle(396, 150, 7);
  g.fillCircle(414, 147, 7);
  g.lineStyle(1, 0xb89a7a, 0.6);
  g.strokeCircle(378, 148, 7);
  g.strokeCircle(396, 150, 7);
  g.strokeCircle(414, 147, 7);
  g.fillStyle(0x3a3430, 0.35);
  g.fillEllipse(394, 154, 44, 6);

  g.fillStyle(0x5c4a3e, 1);
  g.fillRoundedRect(668, 178, 28, 22, 3);
  g.fillStyle(0x6b7a62, 0.85);
  g.fillEllipse(682, 172, 36, 28);
  g.fillStyle(0x4a5544, 0.5);
  g.fillEllipse(678, 168, 14, 20);
  g.fillEllipse(692, 170, 12, 18);

  return g;
}

export function drawHangingLampGlow(
  scene: Phaser.Scene,
  coffeeMachineZone: Phaser.Geom.Rectangle
): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.lampGlow);
  const cx = coffeeMachineZone.x + coffeeMachineZone.width / 2;
  const cordTop = coffeeMachineZone.y - 118;

  g.lineStyle(2, 0x3a3430, 0.55);
  g.lineBetween(cx, cordTop, cx, coffeeMachineZone.y - 4);
  g.fillStyle(C.mapleGlow, 0.14);
  g.fillEllipse(cx, coffeeMachineZone.y - 8, 56, 28);
  g.fillStyle(0xffe8c8, 0.08);
  g.fillEllipse(cx, coffeeMachineZone.y + 8, 72, 48);

  return g;
}
