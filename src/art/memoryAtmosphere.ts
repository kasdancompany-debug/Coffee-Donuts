import Phaser from 'phaser';
import { Depth } from '../config/constants';
import { MemoryScenePalette } from './artDirection';

const EMBER_COUNT = 28;
const TINY_EMBER = 14;

export interface MemoryAtmosphereHandles {
  destroy(): void;
}

/**
 * Dreamlike bloom (layered glow) + slow ember motes — Canvas-safe, lightweight.
 */
export function addMemoryAtmosphere(scene: Phaser.Scene): MemoryAtmosphereHandles {
  const w = scene.scale.width;
  const h = scene.scale.height;

  const bloom = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memoryBloom);
  drawBloomLayer(bloom, w, h);

  const embers: Phaser.GameObjects.Arc[] = [];
  const tweens: Phaser.Tweens.Tween[] = [];

  const addEmber = (x: number, y: number, r: number, color: number, baseA: number): void => {
    const c = scene.add.circle(x, y, r, color, baseA);
    c.setDepth(Depth.memoryEmbers).setScrollFactor(0);
    embers.push(c);
    tweens.push(
      scene.tweens.add({
        targets: c,
        y: y - Phaser.Math.Between(40, 120),
        x: x + Phaser.Math.Between(-18, 18),
        alpha: baseA * Phaser.Math.FloatBetween(0.25, 0.95),
        duration: Phaser.Math.Between(14000, 24000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    );
  };

  for (let i = 0; i < EMBER_COUNT; i++) {
    const gold = i % 3 === 0 ? MemoryScenePalette.emberGold : i % 3 === 1 ? MemoryScenePalette.bloomHoney : 0xffddbb;
    addEmber(
      Phaser.Math.Between(16, w - 16),
      Phaser.Math.Between(h * 0.25, h * 0.92),
      Phaser.Math.Between(1, 3),
      gold,
      Phaser.Math.FloatBetween(0.06, 0.18)
    );
  }

  for (let i = 0; i < TINY_EMBER; i++) {
    const c = scene.add.circle(
      Phaser.Math.Between(8, w - 8),
      Phaser.Math.Between(8, h - 8),
      1,
      0xfff0e0,
      Phaser.Math.FloatBetween(0.04, 0.1)
    );
    c.setDepth(Depth.memoryEmbers).setScrollFactor(0);
    embers.push(c);
    tweens.push(
      scene.tweens.add({
        targets: c,
        x: c.x + Phaser.Math.Between(-24, 24),
        y: c.y + Phaser.Math.Between(-32, 32),
        duration: Phaser.Math.Between(12000, 22000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    );
  }

  const softFrame = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memorySoftFrame);
  drawSoftVignette(softFrame, w, h);

  return {
    destroy(): void {
      tweens.forEach((t) => t.stop());
      embers.forEach((e) => e.destroy());
      bloom.destroy();
      softFrame.destroy();
    },
  };
}

function drawBloomLayer(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(MemoryScenePalette.bloomHoney, 0.09);
  g.fillEllipse(w * 0.5, h * 0.45, w * 0.95, h * 0.7);
  g.fillStyle(MemoryScenePalette.bloomRose, 0.055);
  g.fillEllipse(w * 0.48, h * 0.55, w * 0.7, h * 0.5);
  g.fillStyle(0xfff5eb, 0.04);
  g.fillEllipse(w * 0.5, h * 0.38, w * 0.5, h * 0.28);
}

/** Softer edges than café vignette — feathered feel via stepped alpha */
function drawSoftVignette(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  const v = MemoryScenePalette.vignette;
  g.fillStyle(v, 0.42);
  g.fillRect(0, 0, w, h * 0.18);
  g.fillRect(0, h * 0.82, w, h * 0.18);
  g.fillStyle(v, 0.32);
  g.fillRect(0, 0, w * 0.1, h);
  g.fillRect(w * 0.9, 0, w * 0.1, h);
  g.fillStyle(v, 0.22);
  g.fillRect(0, 0, w * 0.05, h);
  g.fillRect(w * 0.95, 0, w * 0.05, h);
  g.fillStyle(v, 0.38);
  g.fillTriangle(0, 0, w * 0.22, 0, 0, h * 0.22);
  g.fillTriangle(w, 0, w * 0.78, 0, w, h * 0.22);
  g.fillTriangle(0, h, w * 0.2, h, 0, h * 0.78);
  g.fillTriangle(w, h, w * 0.8, h, w, h * 0.78);
}
