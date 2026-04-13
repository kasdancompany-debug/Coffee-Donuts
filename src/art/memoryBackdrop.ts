import Phaser from 'phaser';
import { Depth } from '../config/constants';
import { MemoryScenePalette } from './artDirection';
import { CozyPalette } from '../ui/visualTheme';

export interface MemoryBackdropHandles {
  destroy(): void;
}

/**
 * Grandmother memory — layered umber fields, warm window, candle halo, soft vignette.
 * Parallax: slow horizontal drift on mid/near layers (no scrolling camera).
 */
export function addMemoryBackdrop(scene: Phaser.Scene): MemoryBackdropHandles {
  const w = scene.scale.width;
  const h = scene.scale.height;

  const far = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memoryParallaxFar);
  drawFarField(far, w, h);

  const mid = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memoryParallaxMid);
  drawMidLayer(mid, w, h);
  mid.setX(0);

  const base = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memoryBackdropBase);
  drawWarmForegroundWash(base, w, h);

  const halo = scene.add.graphics().setScrollFactor(0).setDepth(Depth.memoryWarmHalo);
  drawCandleHalo(halo, w, h);

  const tweens: Phaser.Tweens.Tween[] = [];
  tweens.push(
    scene.tweens.add({
      targets: mid,
      x: 10,
      duration: 14000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
  );
  tweens.push(
    scene.tweens.add({
      targets: halo,
      x: -6,
      duration: 11000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
  );

  return {
    destroy(): void {
      tweens.forEach((t) => t.stop());
      far.destroy();
      mid.destroy();
      base.destroy();
      halo.destroy();
    },
  };
}

function drawFarField(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(MemoryScenePalette.voidDeep, 1);
  g.fillRect(0, 0, w, h);
  g.fillStyle(MemoryScenePalette.umberField, 1);
  g.fillRect(0, 0, w, h * 0.78);
  g.fillStyle(MemoryScenePalette.roseUmber, 0.35);
  g.fillEllipse(w * 0.5, h * 0.42, w * 0.92, h * 0.55);
}

function drawMidLayer(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(MemoryScenePalette.umberWarm, 0.5);
  g.fillRect(0, 0, w, h * 0.38);
  g.fillStyle(MemoryScenePalette.windowGlow, 0.16);
  g.fillRoundedRect(w * 0.14, h * 0.08, w * 0.72, h * 0.44, 32);
  g.fillStyle(0xffffff, 0.04);
  g.fillRoundedRect(w * 0.16, h * 0.1, w * 0.68, h * 0.2, 26);
}

function drawWarmForegroundWash(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(CozyPalette.mapleGlow, 0.12);
  g.fillEllipse(w * 0.5, h * 0.58, w * 0.88, h * 0.52);
  g.fillStyle(MemoryScenePalette.bloomHoney, 0.06);
  g.fillEllipse(w * 0.42, h * 0.52, w * 0.45, h * 0.35);
}

function drawCandleHalo(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  g.fillStyle(MemoryScenePalette.candlelight, 0.11);
  g.fillEllipse(w * 0.5, h * 0.64, w * 0.75, h * 0.42);
  g.fillStyle(MemoryScenePalette.bloomRose, 0.05);
  g.fillEllipse(w * 0.52, h * 0.6, w * 0.5, h * 0.28);
}
