import Phaser from 'phaser';
import { NorthernCafePalette } from '../../art/artDirection';
import { CozyPalette } from '../../ui/visualTheme';
import { CafeDepth } from './cafeDepth';

const P = NorthernCafePalette;
const C = CozyPalette;

export interface CafeFurnitureZones {
  counterStaffZone: Phaser.Geom.Rectangle;
  coffeeMachineZone: Phaser.Geom.Rectangle;
  photoZone: Phaser.Geom.Rectangle;
  doorZone: Phaser.Geom.Rectangle;
}

export function drawFurniture(
  scene: Phaser.Scene,
  zones: CafeFurnitureZones
): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(CafeDepth.furniture);
  const { counterStaffZone, coffeeMachineZone, photoZone, doorZone } = zones;

  g.fillStyle(P.counterShadow, 1);
  g.fillRect(136, 154, 528, 44);
  g.fillStyle(P.counterWood, 1);
  g.fillRect(140, 150, 520, 36);
  g.fillStyle(P.counterHighlight, 0.72);
  g.fillRect(140, 150, 520, 7);
  g.fillStyle(0xfff9f2, 0.14);
  g.fillRect(142, 151, 516, 3);
  g.fillStyle(C.mapleAmber, 0.38);
  g.fillRect(140, 178, 520, 4);
  g.lineStyle(2, P.counterShadow, 0.95);
  g.strokeRect(140, 150, 520, 36);
  g.lineStyle(1.2, C.mapleGlow, 0.48);
  g.lineBetween(140, 152, 660, 152);

  g.fillStyle(C.mapleGlow, 0.1);
  g.fillRect(counterStaffZone.x, counterStaffZone.y, counterStaffZone.width, counterStaffZone.height);
  g.fillStyle(C.oliveMuted, 0.07);
  g.fillRect(counterStaffZone.x + 20, counterStaffZone.y + 10, 160, 50);

  const mx = coffeeMachineZone.x;
  const my = coffeeMachineZone.y;
  const mw = coffeeMachineZone.width;
  const mh = coffeeMachineZone.height;
  g.fillStyle(0x2e2824, 1);
  g.fillRoundedRect(mx - 2, my - 2, mw + 4, mh + 4, 6);
  g.fillStyle(P.machineBody, 1);
  g.fillRoundedRect(mx, my, mw, mh, 5);
  g.lineStyle(2, P.counterShadow, 1);
  g.strokeRoundedRect(mx, my, mw, mh, 5);
  g.fillStyle(P.machinePanel, 1);
  g.fillRoundedRect(mx + 10, my + 12, 48, 38, 3);
  g.fillStyle(P.machineChrome, 0.6);
  g.fillRect(mx + 14, my + 16, 40, 9);
  g.fillStyle(C.oliveMuted, 0.85);
  g.fillCircle(mx + 34, my + 58, 5);
  g.fillStyle(0x1a1816, 0.5);
  g.fillCircle(mx + 34, my + 58, 2);

  g.fillStyle(P.frameWood, 1);
  g.fillRoundedRect(photoZone.x - 3, photoZone.y - 3, photoZone.width + 6, photoZone.height + 6, 4);
  g.fillStyle(C.roseWhisper, 0.35);
  g.fillRect(photoZone.x, photoZone.y, photoZone.width, photoZone.height);
  g.fillStyle(P.frameMatte, 1);
  g.fillRect(photoZone.x + 2, photoZone.y + 2, photoZone.width - 4, photoZone.height - 4);
  g.lineStyle(1, P.wallTrimSoft, 0.65);
  g.strokeRect(photoZone.x + 2, photoZone.y + 2, photoZone.width - 4, photoZone.height - 4);
  g.fillStyle(P.glassCool, 0.38);
  g.fillRect(photoZone.x + 10, photoZone.y + 10, photoZone.width - 20, photoZone.height - 26);
  g.lineStyle(1, 0xffffff, 0.15);
  g.lineBetween(photoZone.x + 14, photoZone.y + 20, photoZone.x + 32, photoZone.y + 44);

  g.fillStyle(P.doorWood, 1);
  g.fillRoundedRect(doorZone.x, doorZone.y, doorZone.width, doorZone.height, 3);
  g.fillStyle(P.doorGlass, 0.7);
  g.fillRect(doorZone.x + 12, doorZone.y + 6, doorZone.width - 24, doorZone.height - 12);
  g.fillStyle(C.roseDusty, 0.75);
  g.fillCircle(doorZone.x + doorZone.width - 18, doorZone.y + doorZone.height / 2, 4);
  g.lineStyle(1, P.wallTrim, 0.55);
  g.strokeRoundedRect(doorZone.x, doorZone.y, doorZone.width, doorZone.height, 3);

  return g;
}
