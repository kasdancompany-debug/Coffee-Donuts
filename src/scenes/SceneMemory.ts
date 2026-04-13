import Phaser from 'phaser';
import { addMemoryAtmosphere } from '../art/memoryAtmosphere';
import { addMemoryBackdrop } from '../art/memoryBackdrop';
import { MemoryScenePalette } from '../art/artDirection';
import { startMemorySceneAudio } from '../audio/memorySceneAudio';
import { Fonts } from '../ui/narrativeTheme';
import { CozyTypography } from '../ui/visualTheme';
import { SceneKey, RegistryKey, Depth } from '../config/constants';
import { BranchingDialogueSystem } from '../systems/BranchingDialogueSystem';
import type { GameStateManager } from '../systems/GameStateManager';

export class SceneMemory extends Phaser.Scene {
  private dialogue!: BranchingDialogueSystem;

  constructor() {
    super(SceneKey.Memory);
  }

  private get gameState(): GameStateManager {
    const g = this.registry.get(RegistryKey.gameStateManager);
    if (!g) throw new Error('GameStateManager not registered');
    return g as GameStateManager;
  }

  create(): void {
    this.dialogue = new BranchingDialogueSystem(this, this.gameState);

    const w = this.scale.width;

    const backdrop = addMemoryBackdrop(this);
    const atmosphere = addMemoryAtmosphere(this);
    const audio = startMemorySceneAudio(this);

    this.add
      .text(w / 2, 48, 'Grandmother', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.memoryTitle,
        color: MemoryScenePalette.candlelightStr,
      })
      .setOrigin(0.5, 1)
      .setScrollFactor(0)
      .setDepth(Depth.memoryTitle)
      .setShadow(0, 2, '#1a120e', 6, false, true);

    this.add
      .text(w / 2, 52, 'a kitchen memory', {
        fontFamily: Fonts.display,
        fontSize: '14px',
        fontStyle: 'italic',
        color: MemoryScenePalette.roseMistStr,
      })
      .setOrigin(0.5, 0)
      .setScrollFactor(0)
      .setDepth(Depth.memoryTitle)
      .setAlpha(0.92);

    this.cameras.main.fadeIn(980, 46, 30, 22);

    this.dialogue.run(
      'memory_scene',
      (reason) => {
        if (reason === 'completed') {
          this.registry.set(RegistryKey.memoryComplete, true);
          this.gameState.recordMemoryComplete();
          this.cameras.main.fadeOut(780, 32, 20, 16, (_cam: Phaser.Cameras.Scene2D.Camera, progress: number) => {
            if (progress < 1) return;
            this.scene.resume(SceneKey.CafeDay1);
            this.scene.stop(SceneKey.Memory);
          });
        }
      },
      { presentation: 'memory' }
    );

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.dialogue.dispose();
      backdrop.destroy();
      atmosphere.destroy();
      audio.stop();
    });
  }
}
