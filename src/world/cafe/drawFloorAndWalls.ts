import Phaser from 'phaser';
import { NorthernCafePalette } from '../../art/artDirection';
import { CozyPalette } from '../../ui/visualTheme';
import { StyleTokens } from '../../ui/styleTokens';
import { CafeDepth } from './cafeDepth';

const P = NorthernCafePalette;
const C = CozyPalette;
const W = StyleTokens.world;

export function drawFloorAndWalls(
  scene: Phaser.Scene,
  world: Phaser.Geom.Rectangle
): { wallG: Phaser.GameObjects.Graphics; floorG: Phaser.GameObjects.Graphics } {
  const wx = world.x;
  const wy = world.y;
  const ww = world.width;
  const wh = world.height;

  const wallG = scene.add.graphics().setDepth(CafeDepth.wall);
  const wallH = 168;

  wallG.fillStyle(W.wallPlasterUpper, 1);
  wallG.fillRect(wx, wy, ww, wallH * 0.42);
  wallG.fillStyle(W.wallPlasterMid, 1);
  wallG.fillRect(wx, wy + wallH * 0.36, ww, wallH * 0.38);
  wallG.fillStyle(W.wallBandCool, 1);
  wallG.fillRect(wx, wy + wallH * 0.68, ww, wallH * 0.32);
  wallG.fillStyle(W.wallWashSide, 0.35);
  wallG.fillRect(wx + ww * 0.55, wy + 12, ww * 0.38, wallH * 0.55);

  wallG.lineStyle(3, P.wallTrim, 0.55);
  wallG.strokeRoundedRect(wx + 2, wy + 2, ww - 4, wallH - 4, 3);
  wallG.lineStyle(2, P.wallTrimSoft, 0.45);
  wallG.lineBetween(wx + 10, wy + wallH - 6, wx + ww - 10, wy + wallH - 6);

  wallG.lineStyle(2, P.wallTrimSoft, 0.55);
  wallG.lineBetween(wx + 8, wy + wallH, wx + ww - 8, wy + wallH);

  const floorG = scene.add.graphics().setDepth(CafeDepth.floor);
  const plankTop = wy + wallH;
  const plankH = 34;
  let row = 0;
  for (let y = plankTop; y < wy + wh; y += plankH) {
    const alt = row % 2 === 0;
    floorG.fillStyle(alt ? P.floorA : P.floorB, 1);
    floorG.fillRect(wx, y, ww, plankH + 1);
    floorG.lineStyle(1, alt ? 0xd5c4b4 : 0xcdc0b0, 0.28);
    floorG.lineBetween(wx, y + plankH, wx + ww, y + plankH);
    floorG.lineStyle(1, alt ? 0xc8b8a8 : 0xbeb0a2, 0.18);
    for (let gx = wx + 8; gx < wx + ww; gx += 44) {
      const ox = (row * 19 + gx * 0.7) % 28;
      floorG.lineBetween(gx + ox, y + 3, gx + ox + 24, y + plankH - 3);
    }
    row++;
  }

  floorG.lineStyle(4, P.wallTrim, 0.82);
  floorG.strokeRoundedRect(wx + 3, wy + 3, ww - 6, wh - 6, 5);
  floorG.lineStyle(1, C.mapleGlow, 0.22);
  floorG.strokeRoundedRect(wx + 7, wy + 7, ww - 14, wh - 14, 3);
  floorG.lineStyle(1, 0x8b7358, 0.2);
  floorG.lineBetween(wx + 4, wy + wallH + 6, wx + ww - 4, wy + wallH + 6);

  return { wallG, floorG };
}
