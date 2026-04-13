import Phaser from 'phaser';
import { PlaceholderTextureKey, PLACEHOLDER_CONTRACT } from './artDirection';
import { NPC_PALETTES, rasterizeNpcTopDown, rasterizePlayerTopDown } from './characterSpriteDrawing';

/**
 * One-time bitmap generation for the vertical slice. Call from `ScenePreload` (or boot)
 * before gameplay scenes. Final production: replace with `this.load.image` using same keys.
 */
export function registerPlaceholderTextures(scene: Phaser.Scene): void {
  buildPlayerTexture(scene);
  for (const id of ['c1', 'c2', 'c3'] as const) {
    buildNpcTexture(scene, id);
  }
}

function buildPlayerTexture(scene: Phaser.Scene): void {
  const key = PlaceholderTextureKey.player;
  if (scene.textures.exists(key)) return;

  const { width: W, height: H } = PLACEHOLDER_CONTRACT.player;
  const g = scene.make.graphics({ x: 0, y: 0 });
  rasterizePlayerTopDown(g, W, H);
  g.generateTexture(key, W, H);
  g.destroy();
}

function buildNpcTexture(scene: Phaser.Scene, id: string): void {
  const key = PlaceholderTextureKey.npc(id);
  if (scene.textures.exists(key)) return;

  const W = PLACEHOLDER_CONTRACT.npc.width;
  const H = PLACEHOLDER_CONTRACT.npc.height;
  const pal = NPC_PALETTES[id] ?? NPC_PALETTES.c1;
  const g = scene.make.graphics({ x: 0, y: 0 });
  rasterizeNpcTopDown(g, W, H, pal);
  g.generateTexture(key, W, H);
  g.destroy();
}
