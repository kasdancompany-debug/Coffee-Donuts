import Phaser from 'phaser';
import { SceneKey, RegistryKey } from '../config/constants';
import { GameStateManager } from '../systems/GameStateManager';

/**
 * Bootstrap: ensure global managers exist before any gameplay scene runs.
 */
export class SceneBoot extends Phaser.Scene {
  constructor() {
    super(SceneKey.Boot);
  }

  create(): void {
    if (!this.registry.has(RegistryKey.gameStateManager)) {
      this.registry.set(RegistryKey.gameStateManager, new GameStateManager(this.game));
    }

    this.registry.set(RegistryKey.memoryComplete, false);
    this.registry.set(RegistryKey.customersServedTotal, 0);
    this.registry.set(RegistryKey.pendingReturnFromMemory, false);
    this.registry.set(RegistryKey.warmMemoryPlayed, false);
    this.registry.set(RegistryKey.introFirstDayPlayed, false);
    this.registry.set(RegistryKey.pendingReturnFromFoodMemory, false);

    this.scene.start(SceneKey.Preload);
  }
}
