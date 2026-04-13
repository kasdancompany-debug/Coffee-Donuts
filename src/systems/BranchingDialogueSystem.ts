import Phaser from 'phaser';
import { Depth } from '../config/constants';
import type { DialogueGraph, DialogueGraphChoice, DialogueGraphNode } from '../types/dialogueGraph';
import { getDialogueScript } from '../data/dialogue/scripts/registry';
import type { GameStateManager } from './GameStateManager';
import { Motion, drawMemoryVeilOverlay, drawVeilOverlay } from '../ui/narrativeTheme';
import { computeDialogueLayout, DialogueLayout } from '../ui/dialogue/dialogueLayout';
import { DialoguePanel } from '../ui/dialogue/DialoguePanel';
import { createChoiceRow, createContinueButton } from '../ui/dialogue/dialogueControls';

const REVEAL_MS = 20;
const MEMORY_REVEAL_MS = 34;

export type BranchingDialogueEndReason = 'completed' | 'closed';

export type BranchingDialogueRunOptions = {
  /** Slower, roomier text reveal */
  revealMs?: number;
  /** Warmer paper, softer veil, poetic spacing */
  presentation?: 'default' | 'memory';
};

/**
 * Branching dialogue — uses `DialoguePanel` + measured layout for breathable spacing.
 */
export class BranchingDialogueSystem {
  private overlay?: Phaser.GameObjects.Graphics;
  private panelRoot?: Phaser.GameObjects.Container;
  private dialoguePanel?: DialoguePanel;
  private bodyText?: Phaser.GameObjects.Text;
  private footer?: Phaser.GameObjects.Container;

  private active = false;
  private graph?: DialogueGraph;
  private currentNode?: DialogueGraphNode;
  private fullBody = '';
  private revealedLength = 0;
  private revealTimer?: Phaser.Time.TimerEvent;
  private onComplete?: (reason: BranchingDialogueEndReason) => void;
  private skipRevealHandler?: () => void;
  private panelAnchorY = 0;
  private closing = false;
  private dialoguePresentation: 'default' | 'memory' = 'default';
  private revealMsPerChar = REVEAL_MS;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly gameState: GameStateManager
  ) {}

  get isActive(): boolean {
    return this.active;
  }

  run(
    scriptId: string,
    onComplete?: (reason: BranchingDialogueEndReason) => void,
    options?: BranchingDialogueRunOptions
  ): void {
    if (this.active) return;
    const graph = getDialogueScript(scriptId);
    if (!graph) {
      console.error(`[BranchingDialogueSystem] Unknown script: ${scriptId}`);
      return;
    }
    this.active = true;
    this.closing = false;
    this.graph = graph;
    this.onComplete = onComplete;
    this.dialoguePresentation = options?.presentation ?? 'default';
    if (options?.revealMs !== undefined) {
      this.revealMsPerChar = options.revealMs;
    } else {
      this.revealMsPerChar =
        this.dialoguePresentation === 'memory' ? MEMORY_REVEAL_MS : REVEAL_MS;
    }
    this.buildChrome();
    this.showNode(graph.start);
  }

  close(reason: BranchingDialogueEndReason = 'closed'): void {
    if (!this.active || this.closing) return;
    this.closing = true;
    this.stopRevealTimer();

    if (this.panelRoot) {
      this.scene.tweens.add({
        targets: this.panelRoot,
        alpha: 0,
        y: this.panelAnchorY + 28,
        scaleX: 0.97,
        scaleY: 0.97,
        duration: Motion.panelOut.duration,
        ease: Motion.panelOut.ease,
        onComplete: () => this.finishClose(reason),
      });
      if (this.overlay) {
        this.scene.tweens.add({
          targets: this.overlay,
          alpha: 0,
          duration: Motion.panelOut.duration,
          ease: 'Quad.easeIn',
        });
      }
    } else {
      this.finishClose(reason);
    }
  }

  private finishClose(reason: BranchingDialogueEndReason): void {
    this.teardownChrome();
    this.active = false;
    this.closing = false;
    this.graph = undefined;
    this.currentNode = undefined;
    this.onComplete?.(reason);
    this.onComplete = undefined;
  }

  dispose(): void {
    if (!this.active) return;
    this.closing = false;
    this.stopRevealTimer();
    this.scene.tweens.killTweensOf(
      [this.panelRoot, this.overlay].filter(Boolean) as Phaser.GameObjects.GameObject[]
    );
    this.teardownChrome();
    this.active = false;
    this.graph = undefined;
    this.currentNode = undefined;
  }

  private buildChrome(): void {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;

    this.overlay = this.scene.add.graphics();
    if (this.dialoguePresentation === 'memory') {
      drawMemoryVeilOverlay(this.overlay, w, h);
    } else {
      drawVeilOverlay(this.overlay, w, h);
    }
    this.overlay.setScrollFactor(0);
    this.overlay.setDepth(Depth.ui);
    this.overlay.setAlpha(0);
    this.overlay.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, w, h),
      Phaser.Geom.Rectangle.Contains
    );

    this.skipRevealHandler = () => this.skipReveal();
    this.overlay.on('pointerdown', this.skipRevealHandler);

    const px = w / 2;
    this.panelAnchorY = this.dialoguePresentation === 'memory' ? h * 0.6 : h * 0.68;
    const startLift = this.dialoguePresentation === 'memory' ? 40 : 32;
    this.panelRoot = this.scene.add
      .container(px, this.panelAnchorY + startLift)
      .setScrollFactor(0)
      .setDepth(Depth.ui + 1);
    this.panelRoot.setAlpha(0);
    this.panelRoot.setScale(0.96);

    this.scene.tweens.add({
      targets: this.overlay,
      alpha: 1,
      duration: 340,
      ease: 'Quad.easeOut',
    });
    const pin =
      this.dialoguePresentation === 'memory' ? Motion.memoryPanelIn : Motion.panelIn;
    this.scene.tweens.add({
      targets: this.panelRoot,
      alpha: 1,
      scaleX: 1,
      scaleY: 1,
      y: this.panelAnchorY,
      duration: pin.duration,
      ease: pin.ease,
    });
  }

  private teardownChrome(): void {
    this.stopRevealTimer();
    if (this.overlay && this.skipRevealHandler) {
      this.overlay.off('pointerdown', this.skipRevealHandler);
    }
    this.skipRevealHandler = undefined;
    this.scene.tweens.killTweensOf([this.panelRoot, this.overlay].filter(Boolean));
    this.panelRoot?.destroy(true);
    this.panelRoot = undefined;
    this.dialoguePanel = undefined;
    this.overlay?.destroy();
    this.overlay = undefined;
    this.bodyText = undefined;
    this.footer = undefined;
  }

  private showNode(nodeId: string): void {
    const g = this.graph;
    if (!g || !this.panelRoot) {
      this.close('completed');
      return;
    }
    const node = g.nodes[nodeId];
    if (!node) {
      console.error(`[BranchingDialogueSystem] Missing node: ${nodeId}`);
      this.close('completed');
      return;
    }

    this.currentNode = node;
    this.clearFooter();
    this.stopRevealTimer();

    const hasChoices = Boolean(node.choices && node.choices.length > 0);
    const layout = computeDialogueLayout(this.scene, {
      speaker: node.speaker,
      body: node.text,
      choiceLabels: hasChoices ? node.choices!.map((c) => c.label) : undefined,
      useContinueButton: !hasChoices,
      presentation: this.dialoguePresentation,
    });

    this.panelRoot.removeAll(true);
    this.dialoguePanel = new DialoguePanel(this.scene, layout, node.speaker);
    this.panelRoot.add(this.dialoguePanel);

    this.bodyText = this.dialoguePanel.bodyText;
    this.footer = this.dialoguePanel.footer;

    this.fullBody = node.text;
    this.revealedLength = 0;
    this.startReveal();
  }

  private startReveal(): void {
    this.stopRevealTimer();
    if (!this.bodyText || !this.fullBody.length) {
      this.onRevealComplete();
      return;
    }

    this.revealedLength = 1;
    this.bodyText.setText(this.fullBody.slice(0, this.revealedLength));

    this.revealTimer = this.scene.time.addEvent({
      delay: this.revealMsPerChar,
      callback: () => this.tickReveal(),
      loop: true,
    });
  }

  private tickReveal(): void {
    if (!this.bodyText) return;
    if (this.revealedLength >= this.fullBody.length) {
      this.stopRevealTimer();
      this.onRevealComplete();
      return;
    }
    this.revealedLength += 1;
    this.bodyText.setText(this.fullBody.slice(0, this.revealedLength));
  }

  private skipReveal(): void {
    if (!this.active || !this.bodyText || !this.currentNode) return;
    if (this.revealedLength >= this.fullBody.length) return;
    this.stopRevealTimer();
    this.revealedLength = this.fullBody.length;
    this.bodyText.setText(this.fullBody);
    this.onRevealComplete();
  }

  private stopRevealTimer(): void {
    this.revealTimer?.destroy();
    this.revealTimer = undefined;
  }

  private onRevealComplete(): void {
    const node = this.currentNode;
    if (!node || !this.footer || !this.dialoguePanel) return;

    this.clearFooter();

    if (node.choices && node.choices.length > 0) {
      this.buildChoices(node.choices);
      return;
    }

    const cont = createContinueButton(this.scene, () => this.advanceLinear());
    this.footer.add(cont);
  }

  private buildChoices(choices: DialogueGraphChoice[]): void {
    if (!this.footer || !this.dialoguePanel) return;
    const layout = this.dialoguePanel.layout;
    const L = DialogueLayout;
    const rowW = layout.innerW;

    const built = choices.map((ch) =>
      createChoiceRow(this.scene, ch.label, rowW, layout.choiceTextMaxWidth, () => this.pickChoice(ch))
    );

    const totalH = built.reduce((acc, b) => acc + b.height + L.choiceGap, -L.choiceGap);
    let y = -totalH / 2;
    for (const b of built) {
      b.container.setY(y + b.height / 2);
      this.footer.add(b.container);
      y += b.height + L.choiceGap;
    }
  }

  private advanceLinear(): void {
    const node = this.currentNode;
    if (!node || !this.graph) return;
    if (node.next) {
      this.showNode(node.next);
    } else {
      this.close('completed');
    }
  }

  private pickChoice(choice: DialogueGraphChoice): void {
    if (choice.stats) {
      this.gameState.applyDialogueStatDeltas(choice.stats);
    }
    if (this.graph?.nodes[choice.next]) {
      this.showNode(choice.next);
    } else {
      console.error(`[BranchingDialogueSystem] Missing next node: ${choice.next}`);
      this.close('completed');
    }
  }

  private clearFooter(): void {
    this.footer?.removeAll(true);
  }
}
