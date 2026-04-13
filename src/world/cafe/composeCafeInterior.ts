import Phaser from 'phaser';
import type { CafeLayoutBounds } from '../cafeTypes';
import { addCafeSignageLabel } from './cafeSignage';
import { drawFloorAndWalls } from './drawFloorAndWalls';
import { drawFurniture, type CafeFurnitureZones } from './drawFurniture';
import {
  drawGroundShadows,
  drawRug,
  drawWallMounted,
  drawSurfaceProps,
  drawHangingLampGlow,
} from './drawPropsAndShadows';
import { addCafeMugSteam, addCafeSteam } from './addCafeSteam';

/**
 * Renders the café interior in layered modules — same interaction bounds as the original slice.
 * **Swap:** Replace individual draws with `Image` / atlas sprites; keep `CafeLayoutBounds` stable.
 */
export function renderCafeInterior(scene: Phaser.Scene, world: Phaser.Geom.Rectangle): CafeLayoutBounds {
  drawFloorAndWalls(scene, world);

  const counterStaffZone = new Phaser.Geom.Rectangle(300, 230, 200, 90);
  const coffeeMachineZone = new Phaser.Geom.Rectangle(210, 242, 68, 88);
  const photoZone = new Phaser.Geom.Rectangle(48, 200, 72, 88);
  const doorZone = new Phaser.Geom.Rectangle(340, 452, 120, 40);

  const zones: CafeFurnitureZones = {
    counterStaffZone,
    coffeeMachineZone,
    photoZone,
    doorZone,
  };

  drawGroundShadows(scene, zones, coffeeMachineZone.y);
  drawRug(scene, world);
  drawWallMounted(scene, world);
  drawFurniture(scene, zones);
  drawSurfaceProps(scene);
  drawHangingLampGlow(scene, coffeeMachineZone);
  addCafeSteam(scene, coffeeMachineZone.x, coffeeMachineZone.y);
  addCafeMugSteam(scene, 396, 150);

  addCafeSignageLabel(scene, 160, 128, 'Counter', 'creamOnWood', { size: '13px' });
  addCafeSignageLabel(scene, coffeeMachineZone.x + 2, coffeeMachineZone.y - 22, 'Espresso', 'door', {
    size: '11px',
  });
  addCafeSignageLabel(scene, 50, 184, 'Photo', 'etchedDark', { size: '11px', alpha: 0.95 });
  addCafeSignageLabel(scene, doorZone.x + 34, doorZone.y - 18, 'Out', 'door', { size: '11px' });

  return {
    world,
    counterStaffZone,
    coffeeMachineZone,
    photoZone,
    doorZone,
  };
}
