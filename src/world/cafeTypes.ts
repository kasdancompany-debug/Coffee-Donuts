import Phaser from 'phaser';

/** Stable interaction zones — do not rename without updating interaction code */
export interface CafeLayoutBounds {
  world: Phaser.Geom.Rectangle;
  counterStaffZone: Phaser.Geom.Rectangle;
  coffeeMachineZone: Phaser.Geom.Rectangle;
  photoZone: Phaser.Geom.Rectangle;
  doorZone: Phaser.Geom.Rectangle;
}
