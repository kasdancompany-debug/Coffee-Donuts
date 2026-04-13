import Phaser from 'phaser';
import { SceneKey, RegistryKey, Depth } from '../config/constants';
import { END_DAY_BODY, END_DAY_CTA, END_DAY_TITLE } from '../data/dialogue/endDay';
import type { GameStateManager } from '../systems/GameStateManager';
import { createCozyButton } from '../ui/components/CozyButton';

export class SceneEndDay extends Phaser.Scene {
  constructor() {
    super(SceneKey.EndDay);
  }

  private get gameState(): GameStateManager {
    const g = this.registry.get(RegistryKey.gameStateManager);
    if (!g) throw new Error('GameStateManager not registered');
    return g as GameStateManager;
  }

  create(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.add
      .rectangle(0, 0, w, h, 0x241c18, 1)
      .setOrigin(0)
      .setScrollFactor(0)
      .setDepth(Depth.floor);

    this.add
      .text(w / 2, 72, END_DAY_TITLE, {
        fontFamily: 'Georgia, serif',
        fontSize: '24px',
        color: '#f3e3d2',
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Depth.decor);

    this.add
      .text(w / 2, 140, END_DAY_BODY, {
        fontFamily: 'Georgia, serif',
        fontSize: '17px',
        color: '#e8d4bf',
        align: 'center',
        wordWrap: { width: Math.min(720, w - 48) },
        lineSpacing: 8,
      })
      .setOrigin(0.5, 0)
      .setScrollFactor(0)
      .setDepth(Depth.decor);

    const btnW = Math.min(300, w - 64);
    const btn = createCozyButton(this, {
      width: btnW,
      height: 50,
      label: END_DAY_CTA,
      variant: 'primary',
      fontSize: '16px',
      onClick: () => {
        this.gameState.resetSlice();
        this.scene.start(SceneKey.CafeDay1);
      },
      radius: 14,
    });
    btn.setPosition(w / 2, h - 96).setScrollFactor(0).setDepth(Depth.ui);
  }
}
