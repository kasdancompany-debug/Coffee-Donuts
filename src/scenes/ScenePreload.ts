import Phaser from 'phaser';
import { SceneKey } from '../config/constants';
import { registerPlaceholderTextures } from '../art/placeholderTextures';

/**
 * Asset loading — atlases/audio here. Procedural placeholders registered before Day 1.
 */
export class ScenePreload extends Phaser.Scene {
  constructor() {
    super(SceneKey.Preload);
  }

  preload(): void {
    /* Example:
    this.load.atlas('cafe', 'cafe.png', 'cafe.json');
    */
    /** Café + memory audio: optional files under `public/audio/` — see `public/audio/README.txt`.
     * Day 1 also lazy-loads café clips in `bootCafeAudio` if not already cached.
     */
  }

  create(): void {
    registerPlaceholderTextures(this);
    this.scene.start(SceneKey.CafeDay1);
  }
}
