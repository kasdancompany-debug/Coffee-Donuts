import Phaser from 'phaser';
import { Depth } from '../config/constants';
import type { GameStats, StatKey } from '../types/stats';
import { STAT_KEYS } from '../types/stats';
import type { GameStateManager } from '../systems/GameStateManager';
import { Fonts, NarrativeTheme } from './narrativeTheme';
import { CozyPalette } from './visualTheme';

const STAT_LABEL: Record<StatKey, string> = {
  belonging: 'Belonging',
  communityTrust: 'Trust',
  culturalConfidence: 'Voice',
  cash: 'Tips',
};

const CARD_H = 36;
const CARD_GAP = 10;
const FLOAT_RISE = 52;
const DURATION_IN = 200;
const DURATION_HOLD = 420;
const DURATION_OUT = 1280;

/**
 * Soft stat toast — stacks with even spacing, drifts upward and dissolves.
 */
export class StatPopupLayer {
  private last: GameStats | null = null;
  private depthBase = Depth.ui + 5;
  private anchorX = 0;
  private anchorY = 118;
  private active: Phaser.GameObjects.Container[] = [];

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly gameState: GameStateManager
  ) {}

  mount(): void {
    this.last = { ...this.gameState.snapshot };
    this.gameState.events.on('changed', this.onChanged, this);
    this.layoutAnchor();
    this.scene.scale.on('resize', this.layoutAnchor, this);
  }

  private layoutAnchor(): void {
    this.anchorX = this.scene.scale.width - 22;
  }

  private onChanged(snapshot: GameStats): void {
    if (!this.last) {
      this.last = { ...snapshot };
      return;
    }

    const stagger: { key: StatKey; delta: number }[] = [];
    for (const key of STAT_KEYS) {
      const delta = snapshot[key] - this.last[key];
      if (delta !== 0) stagger.push({ key, delta });
    }
    this.last = { ...snapshot };

    stagger.forEach((item, i) => {
      this.scene.time.delayedCall(i * 85, () => this.spawnPopup(item.key, item.delta));
    });
  }

  private slotY(index: number): number {
    return this.anchorY + index * (CARD_H + CARD_GAP);
  }

  private reflowStack(): void {
    this.active.forEach((c, i) => {
      const targetY = this.slotY(i);
      this.scene.tweens.add({
        targets: c,
        y: targetY,
        duration: 220,
        ease: 'Sine.easeOut',
      });
    });
  }

  private spawnPopup(key: StatKey, delta: number): void {
    const sign = delta > 0 ? '+' : '';
    const label = STAT_LABEL[key];
    const text = `${sign}${delta} ${label}`;

    const padX = 14;
    const t = this.scene.add
      .text(0, 0, text, {
        fontFamily: Fonts.body,
        fontSize: '12px',
        color: NarrativeTheme.inkStr,
      })
      .setOrigin(1, 0.5);

    const tw = t.width + padX * 2;
    const th = CARD_H;
    const g = this.scene.add.graphics();
    drawStatToast(g, tw, th);

    const slot = this.active.length;
    const startY = this.slotY(slot);

    const root = this.scene.add.container(this.anchorX, startY, [g, t.setPosition(-padX - 4, 0)]);
    this.active.push(root);

    root.setScrollFactor(0);
    root.setDepth(this.depthBase);
    root.setAlpha(0);
    root.setScale(0.94);

    this.scene.tweens.add({
      targets: root,
      alpha: 1,
      scaleX: 1,
      scaleY: 1,
      duration: DURATION_IN,
      ease: 'Cubic.easeOut',
    });

    this.scene.tweens.add({
      targets: root,
      y: startY - FLOAT_RISE,
      alpha: 0,
      duration: DURATION_OUT,
      delay: DURATION_HOLD,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        const idx = this.active.indexOf(root);
        if (idx >= 0) {
          this.active.splice(idx, 1);
          root.destroy(true);
          this.reflowStack();
        }
      },
    });
  }

  destroy(): void {
    this.gameState.events.off('changed', this.onChanged, this);
    this.scene.scale.off('resize', this.layoutAnchor, this);
    this.active.forEach((c) => c?.destroy(true));
    this.active = [];
  }
}

function drawStatToast(g: Phaser.GameObjects.Graphics, w: number, h: number): void {
  const r = 11;
  const left = -w;
  const top = -h / 2;

  g.clear();
  g.fillStyle(NarrativeTheme.veil, 0.09);
  g.fillRoundedRect(left + 2, top + 4, w, h, r);

  g.fillStyle(0xf9f2ea, 0.97);
  g.fillRoundedRect(left, top, w, h, r);

  g.fillStyle(CozyPalette.roseWhisper, 0.5);
  g.fillRoundedRect(left, top, 3, h, 2);

  g.lineStyle(1, CozyPalette.honeyWood, 0.35);
  g.strokeRoundedRect(left, top, w, h, r);

  g.lineStyle(1, 0xffffff, 0.3);
  g.beginPath();
  g.moveTo(left + r + 2, top + 2);
  g.lineTo(left + w - 2, top + 2);
  g.strokePath();
}
