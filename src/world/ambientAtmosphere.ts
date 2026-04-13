import Phaser from 'phaser';
import { Depth } from '../config/constants';
import { CozyPalette } from '../ui/visualTheme';

const SPECK_COUNT = 38;
const TINY_SPECK_COUNT = 22;

export interface CafeAtmosphereHandles {
  destroy(): void;
}

/**
 * Full-screen café mood: warm center wash, focal glows, drifting motes, soft vignette.
 * Canvas-safe layered fills — no shaders. Keeps mid play area readable (npc depth above).
 */
export function addCafeAtmosphere(scene: Phaser.Scene, world: Phaser.Geom.Rectangle): CafeAtmosphereHandles {
  const w = world.width;
  const h = world.height;
  const vx = world.x;
  const vy = world.y;
  const wash = scene.add.graphics().setDepth(Depth.cafeAmbientGradient).setScrollFactor(0);
  drawWarmAmbientWash(wash, vx, vy, w, h);
  drawFocalLampGlows(wash, vx, vy);

  const vignette = scene.add.graphics().setDepth(Depth.cafeVignette).setScrollFactor(0);
  drawPlayAreaVignette(vignette, vx, vy, w, h);

  const motes: Phaser.GameObjects.Arc[] = [];
  const tweens: Phaser.Tweens.Tween[] = [];

  const addMote = (x: number, y: number, r: number, baseA: number, slow: boolean): void => {
    const c = scene.add.circle(x, y, r, 0xf5e6d8, baseA);
    c.setDepth(Depth.cafeMotes).setScrollFactor(0);
    motes.push(c);
    const tw = scene.tweens.add({
      targets: c,
      x: x + Phaser.Math.Between(-22, 22),
      y: slow ? y + Phaser.Math.Between(-20, 4) : y + Phaser.Math.Between(-14, 14),
      alpha: baseA * Phaser.Math.FloatBetween(0.4, 1.05),
      duration: slow ? Phaser.Math.Between(11000, 18000) : Phaser.Math.Between(5000, 10000),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
    tweens.push(tw);
  };

  for (let i = 0; i < SPECK_COUNT; i++) {
    addMote(
      vx + Phaser.Math.Between(24, w - 24),
      vy + Phaser.Math.Between(24, h - 24),
      Phaser.Math.Between(1, 3),
      Phaser.Math.FloatBetween(0.04, 0.13),
      i % 3 === 0
    );
  }
  for (let i = 0; i < TINY_SPECK_COUNT; i++) {
    const c = scene.add.circle(
      vx + Phaser.Math.Between(16, w - 16),
      vy + Phaser.Math.Between(16, h - 16),
      1,
      0xfff5eb,
      Phaser.Math.FloatBetween(0.03, 0.08)
    );
    c.setDepth(Depth.cafeMotes).setScrollFactor(0);
    motes.push(c);
    tweens.push(
      scene.tweens.add({
        targets: c,
        x: c.x + Phaser.Math.Between(-30, 30),
        y: c.y + Phaser.Math.Between(-20, 20),
        duration: Phaser.Math.Between(8000, 15000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    );
  }

  const destroy = (): void => {
    tweens.forEach((t) => t.stop());
    motes.forEach((m) => m.destroy());
    wash.destroy();
    vignette.destroy();
  };

  return { destroy };
}

/** Warmer center, slightly cooler/darker implied edges — emotional “gathering” light */
function drawWarmAmbientWash(
  g: Phaser.GameObjects.Graphics,
  vx: number,
  vy: number,
  w: number,
  h: number
): void {
  const cx = vx + w * 0.5;
  const cy = vy + h * 0.46;
  g.fillStyle(0xf6ecdf, 0.14);
  g.fillEllipse(cx, cy, w * 0.84, h * 0.74);
  g.fillStyle(CozyPalette.mapleGlow, 0.075);
  g.fillEllipse(cx, vy + h * 0.38, w * 0.58, h * 0.44);
  g.fillStyle(0xd4a574, 0.042);
  g.fillEllipse(vx + w * 0.28, vy + h * 0.22, w * 0.36, h * 0.24);
  g.fillStyle(0xffe8c8, 0.028);
  g.fillEllipse(vx + w * 0.62, vy + h * 0.32, w * 0.22, h * 0.18);
}

/** Soft pools of light at readable focal props (screen-space coords for fixed camera) */
function drawFocalLampGlows(g: Phaser.GameObjects.Graphics, vx: number, vy: number): void {
  g.fillStyle(0xffe8c8, 0.07);
  g.fillEllipse(vx + 244, vy + 198, 120, 72);
  g.fillStyle(CozyPalette.mapleGlow, 0.055);
  g.fillEllipse(vx + 400, vy + 168, 200, 48);
  g.fillStyle(0xf0dcc4, 0.045);
  g.fillEllipse(vx + 412, vy + 368, 220, 100);
  g.fillStyle(0xc9b89a, 0.035);
  g.fillEllipse(vx + 400, vy + 458, 160, 36);
  g.fillStyle(0xfff9f0, 0.04);
  g.fillEllipse(vx + 140, vy + 210, 72, 88);
}

/** Darker corners / long edges; center stays clear for gameplay */
function drawPlayAreaVignette(
  g: Phaser.GameObjects.Graphics,
  vx: number,
  vy: number,
  w: number,
  h: number
): void {
  const edge = 0x1e1814;

  g.fillStyle(edge, 0.22);
  g.fillRect(vx, vy, w, h * 0.14);
  g.fillRect(vx, vy + h * 0.86, w, h * 0.14);
  g.fillStyle(edge, 0.16);
  g.fillRect(vx, vy, w * 0.07, h);
  g.fillRect(vx + w * 0.93, vy, w * 0.07, h);
  g.fillStyle(edge, 0.11);
  g.fillRect(vx, vy, w * 0.04, h);
  g.fillRect(vx + w * 0.96, vy, w * 0.04, h);

  g.fillStyle(edge, 0.07);
  g.fillTriangle(vx, vy, vx + w * 0.22, vy, vx, vy + h * 0.2);
  g.fillTriangle(vx + w, vy, vx + w * 0.78, vy, vx + w, vy + h * 0.2);

  g.fillStyle(CozyPalette.mapleGlow, 0.055);
  g.fillEllipse(vx + w * 0.5, vy + h * 0.42, w * 0.38, h * 0.32);
}
