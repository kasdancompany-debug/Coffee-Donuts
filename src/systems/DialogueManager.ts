import Phaser from 'phaser';
import type { DialogueNode } from '../types/dialogue';
import { Depth } from '../config/constants';
import { createCozyButton } from '../ui/components/CozyButton';

const COLORS = {
  overlay: 0x2a211c,
  panel: 0xf3e3d2,
  panelBorder: 0x8b6f52,
  text: '#3a2f2a',
  accent: '#7a4a32',
};

export type DialogueEndReason = 'completed' | 'closed';

export interface DialogueShowOptions {
  /** Fires when the player picks a branching choice (not “Continue”) */
  onChoice?: (choiceId: string) => void;
}

/**
 * Modal dialogue + choices. Content usually comes from `src/data/dialogue/*`.
 */
export class DialogueManager {
  private overlay?: Phaser.GameObjects.Rectangle;
  private panel?: Phaser.GameObjects.Container;
  private active = false;
  private nodes: DialogueNode[] = [];
  private currentIndex = 0;
  private onEnd?: (reason: DialogueEndReason) => void;
  private onChoice?: (choiceId: string) => void;

  constructor(private readonly scene: Phaser.Scene) {}

  get isActive(): boolean {
    return this.active;
  }

  show(
    nodes: DialogueNode[],
    onEnd: (reason: DialogueEndReason) => void,
    options?: DialogueShowOptions
  ): void {
    if (this.active) return;
    this.active = true;
    this.nodes = nodes;
    this.currentIndex = 0;
    this.onEnd = onEnd;
    this.onChoice = options?.onChoice;
    this.buildChrome();
    this.renderCurrent();
  }

  close(reason: DialogueEndReason = 'closed'): void {
    if (!this.active) return;
    this.active = false;
    this.panel?.destroy(true);
    this.panel = undefined;
    this.overlay?.destroy();
    this.overlay = undefined;
    this.onChoice = undefined;
    const fn = this.onEnd;
    this.onEnd = undefined;
    fn?.(reason);
  }

  private buildChrome(): void {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    this.overlay = this.scene.add
      .rectangle(0, 0, w, h, COLORS.overlay, 0.55)
      .setOrigin(0)
      .setScrollFactor(0)
      .setDepth(Depth.ui)
      .setInteractive({ useHandCursor: false });

    this.overlay.on('pointerdown', () => {});

    this.panel = this.scene.add.container(w / 2, h * 0.72).setScrollFactor(0).setDepth(Depth.ui + 1);
  }

  private renderCurrent(): void {
    if (!this.panel) return;
    this.panel.removeAll(true);
    const node = this.nodes[this.currentIndex];
    if (!node) {
      this.close('completed');
      return;
    }

    const panelW = Math.min(720, this.scene.scale.width - 48);
    const pad = 20;

    const bg = this.scene.add.graphics();
    bg.fillStyle(COLORS.panel, 1);
    bg.lineStyle(3, COLORS.panelBorder, 1);
    const panelH = 200;
    bg.fillRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 14);
    bg.strokeRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 14);
    this.panel.add(bg);

    const speaker = this.scene.add
      .text(-panelW / 2 + pad, -panelH / 2 + 14, node.speaker, {
        fontFamily: 'Georgia, serif',
        fontSize: '15px',
        color: COLORS.accent,
        fontStyle: 'bold',
      })
      .setOrigin(0, 0);
    this.panel.add(speaker);

    const body = this.scene.add
      .text(-panelW / 2 + pad, -panelH / 2 + 44, node.text, {
        fontFamily: 'Georgia, serif',
        fontSize: '17px',
        color: COLORS.text,
        wordWrap: { width: panelW - pad * 2 },
        lineSpacing: 4,
      })
      .setOrigin(0, 0);
    this.panel.add(body);

    const choiceY = panelH / 2 - 24;
    if (node.choices && node.choices.length > 0) {
      const gap = 10;
      let x = -((node.choices.length * 140 + (node.choices.length - 1) * gap) / 2) + 70;
      for (const ch of node.choices) {
        const btn = this.makeChoiceButton(ch.label, x, choiceY, () => {
          this.handleChoiceAdvance(ch.id);
        }, false);
        x += 140 + gap;
        this.panel.add(btn);
      }
    } else {
      const cont = this.makeChoiceButton(
        'Continue',
        0,
        choiceY,
        () => {
          this.currentIndex += 1;
          this.renderCurrent();
        },
        true
      );
      this.panel.add(cont);
    }
  }

  private handleChoiceAdvance(choiceId: string): void {
    this.onChoice?.(choiceId);
    this.currentIndex += 1;
    this.renderCurrent();
  }

  private makeChoiceButton(
    label: string,
    x: number,
    y: number,
    onClick: () => void,
    primary: boolean
  ): Phaser.GameObjects.Container {
    const btn = createCozyButton(this.scene, {
      width: 136,
      height: 42,
      label,
      variant: primary ? 'primary' : 'secondary',
      fontSize: '13px',
      wordWrapWidth: 124,
      onClick,
      radius: 12,
    });
    btn.setPosition(x, y);
    return btn;
  }
}
