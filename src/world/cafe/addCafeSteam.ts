import Phaser from 'phaser';
import { CozyPalette } from '../../ui/visualTheme';
import { CafeDepth } from './cafeDepth';

export interface SteamPuffOptions {
  /** ms between spawns */
  interval?: number;
  /** Vertical rise in px */
  riseMin?: number;
  riseMax?: number;
}

/**
 * Lightweight rising steam — visual only, no gameplay hitbox.
 */
export function addCafeSteam(
  scene: Phaser.Scene,
  machineX: number,
  machineY: number,
  options?: SteamPuffOptions
): void {
  const rootX = machineX + 34;
  const baseY = machineY + 8;
  spawnSteamLoop(scene, rootX, baseY, options ?? { interval: 480, riseMin: 34, riseMax: 58 });
}

/** Smaller wisps above the counter mugs — paired with the machine */
export function addCafeMugSteam(scene: Phaser.Scene, centerX: number, baseY: number): void {
  spawnSteamLoop(scene, centerX, baseY, {
    interval: 620,
    riseMin: 26,
    riseMax: 44,
  });
}

function spawnSteamLoop(
  scene: Phaser.Scene,
  rootX: number,
  baseY: number,
  opts: SteamPuffOptions
): void {
  const interval = opts.interval ?? 500;
  const riseMin = opts.riseMin ?? 30;
  const riseMax = opts.riseMax ?? 52;

  const ev = scene.time.addEvent({
    delay: interval,
    loop: true,
    callback: () => {
      const c = scene.add.circle(
        rootX + Phaser.Math.Between(-9, 9),
        baseY + Phaser.Math.Between(0, 10),
        Phaser.Math.Between(2, 5),
        CozyPalette.steamMist,
        Phaser.Math.FloatBetween(0.12, 0.26)
      );
      c.setDepth(CafeDepth.steam);
      scene.tweens.add({
        targets: c,
        y: baseY - Phaser.Math.Between(riseMin, riseMax),
        alpha: 0,
        scaleX: 1.45,
        scaleY: 1.6,
        duration: Phaser.Math.Between(1600, 2300),
        onComplete: () => {
          c.destroy();
        },
      });
    },
  });

  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    ev.destroy();
  });
}
