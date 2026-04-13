import Phaser from 'phaser';
import type { QueuedCustomer } from '../types/customer';
import { Depth } from '../config/constants';
import { createCozyButton } from '../ui/components/CozyButton';
import { Fonts, Motion, NarrativeTheme, drawPaperPanel, drawSoftPanelShadow, drawVeilOverlay } from '../ui/narrativeTheme';
import { CozyPalette, CozyRadius } from '../ui/visualTheme';

export interface ServeOrderCallbacks {
  onServe: (options: { kindWord: boolean }) => void;
  onCancel?: () => void;
}

/**
 * Order ticket panel — paper stack, warm primary action, gentle entrance.
 */
export class ServeOrderPanel {
  private overlay?: Phaser.GameObjects.Graphics;
  private root?: Phaser.GameObjects.Container;
  private active = false;

  constructor(private readonly scene: Phaser.Scene) {}

  get isOpen(): boolean {
    return this.active;
  }

  open(customer: QueuedCustomer, callbacks: ServeOrderCallbacks): void {
    if (this.active) return;
    this.active = true;

    const w = this.scene.scale.width;
    const h = this.scene.scale.height;

    const overlay = this.scene.add.graphics();
    drawVeilOverlay(overlay, w, h);
    overlay.setScrollFactor(0);
    overlay.setDepth(Depth.ui + 10);
    overlay.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, w, h),
      Phaser.Geom.Rectangle.Contains
    );

    const panelW = Math.min(420, w - 48);
    const panelH = 248;
    const root = this.scene.add
      .container(w / 2, h * 0.44)
      .setScrollFactor(0)
      .setDepth(Depth.ui + 11);

    root.setAlpha(0);
    root.setScale(0.96);
    this.scene.tweens.add({
      targets: root,
      alpha: 1,
      scaleX: 1,
      scaleY: 1,
      duration: Motion.panelIn.duration,
      ease: Motion.panelIn.ease,
    });

    const shadow = this.scene.add.graphics();
    drawSoftPanelShadow(shadow, 0, 0, panelW + 10, panelH + 10, 18);
    root.add(shadow);

    const face = this.scene.add.graphics();
    drawPaperPanel(face, 0, 0, panelW, panelH, CozyRadius.dialoguePanel);
    root.add(face);

    const ticketStripe = this.scene.add.graphics();
    ticketStripe.fillStyle(CozyPalette.mapleAmber, 0.55);
    ticketStripe.fillRect(-panelW / 2 + 18, -panelH / 2 + 6, panelW - 36, 4);
    root.add(ticketStripe);

    const moodLabel =
      customer.mood === 'calm' ? 'At ease' : customer.mood === 'neutral' ? 'Neutral' : 'A little wound up';

    root.add(
      this.scene.add
        .text(0, -panelH / 2 + 20, 'Order', {
          fontFamily: Fonts.display,
          fontSize: '12px',
          color: CozyPalette.labelWarm,
          fontStyle: 'italic',
        })
        .setOrigin(0.5, 0)
    );

    root.add(
      this.scene.add
        .text(0, -panelH / 2 + 38, customer.displayName, {
          fontFamily: Fonts.display,
          fontSize: '20px',
          color: NarrativeTheme.inkStr,
        })
        .setOrigin(0.5, 0)
    );

    root.add(
      this.scene.add
        .text(0, -panelH / 2 + 66, `Mood · ${moodLabel}`, {
          fontFamily: Fonts.body,
          fontSize: '13px',
          color: NarrativeTheme.sepiaStr,
        })
        .setOrigin(0.5, 0)
    );

    const dash = this.scene.add.graphics();
    dash.lineStyle(1, NarrativeTheme.woodLight, 0.42);
    dash.lineBetween(-panelW / 2 + 24, -panelH / 2 + 92, panelW / 2 - 24, -panelH / 2 + 92);
    root.add(dash);

    root.add(
      this.scene.add
        .text(0, -panelH / 2 + 102, customer.orderSummary, {
          fontFamily: Fonts.body,
          fontSize: '16px',
          color: NarrativeTheme.inkStr,
          align: 'center',
          wordWrap: { width: panelW - 40 },
          lineSpacing: 5,
        })
        .setOrigin(0.5, 0)
    );

    const mkBtn = (label: string, y: number, cb: () => void, primary: boolean) => {
      const bw = Math.min(340, panelW - 36);
      const bh = 46;
      const c = createCozyButton(this.scene, {
        width: bw,
        height: bh,
        label,
        variant: primary ? 'primary' : 'secondary',
        fontSize: primary ? '14px' : '13px',
        wordWrapWidth: bw - 24,
        lineSpacing: 3,
        onClick: cb,
        radius: 12,
      });
      c.setY(y);
      return c;
    };

    const closeAll = () => {
      overlay.destroy();
      root.destroy(true);
      this.overlay = undefined;
      this.root = undefined;
      this.active = false;
    };

    const serveLabel = `Serve · ${truncate(customer.orderSummary, 32)}`;

    root.add(
      mkBtn(serveLabel, panelH / 2 - 52, () => {
        closeAll();
        callbacks.onServe({ kindWord: false });
      }, true)
    );

    root.add(
      mkBtn('Add a kind word', panelH / 2 - 6, () => {
        closeAll();
        callbacks.onServe({ kindWord: true });
      }, false)
    );

    overlay.on('pointerdown', () => {
      closeAll();
      callbacks.onCancel?.();
    });

    this.overlay = overlay;
    this.root = root;
  }

  close(): void {
    if (!this.active) return;
    this.overlay?.destroy();
    this.root?.destroy(true);
    this.overlay = undefined;
    this.root = undefined;
    this.active = false;
  }
}

function truncate(s: string, max: number): string {
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}
