import Phaser from 'phaser';
import { Depth } from '../config/constants';
import type { GameStateManager } from './GameStateManager';
import { StatPopupLayer } from '../ui/StatPopupLayer';
import { Fonts, NarrativeTheme } from '../ui/narrativeTheme';
import { drawCozyPromptPlate } from '../ui/components/cozyButtonDraw';
import { drawHudCardFace } from '../ui/hudDraw';
import { CozyPalette, CozyRadius, CozySpacing, CozyTypography } from '../ui/visualTheme';
import { StyleTokens } from '../ui/styleTokens';

/** Session-facing HUD slice — café scene drives served/queue; stats come from `GameStateManager`. */
export interface CafeHudSnapshot {
  headline: string;
  served: number;
  serveGoal: number;
  queueOpen: boolean;
}

/**
 * Top information card + bottom hint — warm hierarchy, not a debug strip.
 */
export class UiManager {
  private hint?: Phaser.GameObjects.Container;
  private hintFace?: Phaser.GameObjects.Graphics;
  private hintText?: Phaser.GameObjects.Text;

  private hudRoot?: Phaser.GameObjects.Container;
  private hudShadow?: Phaser.GameObjects.Graphics;
  private hudFace?: Phaser.GameObjects.Graphics;
  private headlineText?: Phaser.GameObjects.Text;
  private queuePillBg?: Phaser.GameObjects.Graphics;
  private queuePillText?: Phaser.GameObjects.Text;
  private servedCaption?: Phaser.GameObjects.Text;
  private servedNum?: Phaser.GameObjects.Text;
  private servedDenom?: Phaser.GameObjects.Text;
  private divider?: Phaser.GameObjects.Graphics;
  private cashCaption?: Phaser.GameObjects.Text;
  private cashValue?: Phaser.GameObjects.Text;
  private statLabels?: Phaser.GameObjects.Text[];
  private statValues?: Phaser.GameObjects.Text[];

  private popups?: StatPopupLayer;
  private hudW = 540;
  private hudH = 122;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly gameState: GameStateManager
  ) {}

  mount(): void {
    this.popups = new StatPopupLayer(this.scene, this.gameState);
    this.popups.mount();

    const w = this.scene.scale.width;
    const h = this.scene.scale.height;

    this.hudW = Math.min(580, w - CozySpacing.hudMarginX * 2);
    this.hudH = 122;

    const hudX = CozySpacing.hudMarginX + this.hudW / 2;
    const hudY = CozySpacing.hudMarginY + this.hudH / 2;

    this.hudRoot = this.scene.add.container(hudX, hudY).setScrollFactor(0).setDepth(Depth.ui + 2);

    this.hudShadow = this.scene.add.graphics();
    this.drawHudShadow();
    this.hudRoot.add(this.hudShadow);

    this.hudFace = this.scene.add.graphics();
    drawHudCardFace(this.hudFace, 0, 0, this.hudW, this.hudH, CozyRadius.hudBar);
    this.hudRoot.add(this.hudFace);

    const halfW = this.hudW / 2;
    const halfH = this.hudH / 2;
    const pad = 20;

    this.headlineText = this.scene.add
      .text(-halfW + pad, -halfH + 14, '', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudHeadline,
        color: StyleTokens.text.bodyInkStr,
        letterSpacing: 0.35,
        wordWrap: { width: this.hudW - 168 },
      })
      .setOrigin(0, 0);
    this.hudRoot.add(this.headlineText);

    this.queuePillBg = this.scene.add.graphics();
    this.queuePillText = this.scene.add
      .text(0, 0, '', {
        fontFamily: Fonts.display,
        fontSize: '11px',
        color: NarrativeTheme.inkStr,
        letterSpacing: 0.4,
      })
      .setOrigin(1, 0);
    const pillWrap = this.scene.add.container(halfW - pad, -halfH + 14, [this.queuePillBg, this.queuePillText]);
    this.hudRoot.add(pillWrap);

    this.servedCaption = this.scene.add
      .text(-halfW + pad, -halfH + 48, 'Served', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudCaption,
        color: NarrativeTheme.sepiaStr,
        letterSpacing: 1.2,
      })
      .setOrigin(0, 0);
    this.hudRoot.add(this.servedCaption);

    this.servedNum = this.scene.add
      .text(0, 0, '0', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudServed,
        color: '#c9a06c',
      })
      .setOrigin(0, 0);
    this.hudRoot.add(this.servedNum);

    this.servedDenom = this.scene.add
      .text(0, 0, '/3', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudServedDenom,
        color: StyleTokens.text.mutedStr,
      })
      .setOrigin(0, 0);
    this.hudRoot.add(this.servedDenom);

    this.divider = this.scene.add.graphics();
    this.hudRoot.add(this.divider);

    this.cashCaption = this.scene.add
      .text(0, 0, 'Tips', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudCaption,
        color: NarrativeTheme.sepiaStr,
        letterSpacing: 0.8,
      })
      .setOrigin(0, 1);

    this.cashValue = this.scene.add
      .text(0, 0, '$0', {
        fontFamily: Fonts.display,
        fontSize: CozyTypography.hudCash,
        color: '#9a6e42',
        letterSpacing: 0.5,
      })
      .setOrigin(0, 1);

    const statSpecs = [{ label: '♥ Belong' }, { label: 'Trust' }, { label: 'Voice' }];
    this.statLabels = statSpecs.map((s) =>
      this.scene.add
        .text(0, 0, s.label, {
          fontFamily: Fonts.body,
          fontSize: CozyTypography.hudCaption,
          color: NarrativeTheme.sepiaStr,
          letterSpacing: 0.6,
        })
        .setOrigin(0.5, 1)
    );
    this.statValues = statSpecs.map(() =>
      this.scene.add
        .text(0, 0, '0', {
          fontFamily: Fonts.display,
          fontSize: CozyTypography.hudVital,
          color: StyleTokens.text.bodyInkStr,
        })
        .setOrigin(0.5, 1)
    );
    this.statLabels.forEach((t) => this.hudRoot!.add(t));
    this.statValues.forEach((t) => this.hudRoot!.add(t));

    this.hudRoot.add(this.cashCaption);
    this.hudRoot.add(this.cashValue);

    this.layoutVitalsRow();
    this.drawDivider();
    this.layoutServedFraction();

    const hintW = Math.min(560, w - 32);
    const hintH = 44;
    this.hint = this.scene.add
      .container(w / 2, h - CozySpacing.hintBottom - hintH / 2)
      .setScrollFactor(0)
      .setDepth(Depth.ui + 2);

    this.hintFace = this.scene.add.graphics();
    drawCozyPromptPlate(this.hintFace, 0, 0, hintW, hintH, 12);
    this.hint.add(this.hintFace);

    this.hintText = this.scene.add
      .text(0, 0, '', {
        fontFamily: Fonts.body,
        fontSize: '13px',
        color: NarrativeTheme.inkStr,
        align: 'center',
        wordWrap: { width: hintW - 32 },
        lineSpacing: 3,
      })
      .setOrigin(0.5)
      .setShadow(0, 1, '#2a211c', 1, false, false);
    this.hint.add(this.hintText);

    this.scene.scale.on('resize', this.onResize, this);
    this.gameState.events.on('changed', this.refreshStats, this);
    this.refreshStats();
    this.hint.setVisible(false);
  }

  private layoutServedFraction(): void {
    if (!this.servedNum || !this.servedDenom) return;
    const halfW = this.hudW / 2;
    const halfH = this.hudH / 2;
    const pad = 20;
    const nx = -halfW + pad + 76;
    this.servedNum.setPosition(nx, -halfH + 38);
    this.servedDenom.setPosition(nx + this.servedNum.width + 4, -halfH + 44);
  }

  private drawHudShadow(): void {
    if (!this.hudShadow) return;
    this.hudShadow.clear();
    const layers = [
      { dy: 9, a: 0.12 },
      { dy: 5, a: 0.08 },
      { dy: 1, a: 0.05 },
    ];
    const w = this.hudW + 10;
    const h = this.hudH + 10;
    const r = CozyRadius.hudBar;
    const left = -w / 2;
    const top = -h / 2;
    for (const layer of layers) {
      this.hudShadow.fillStyle(NarrativeTheme.veil, layer.a);
      this.hudShadow.fillRoundedRect(left + 1, top + layer.dy, w - 2, h, r);
    }
  }

  private drawDivider(): void {
    if (!this.divider) return;
    const halfW = this.hudW / 2;
    const halfH = this.hudH / 2;
    const y = -halfH + 78;
    this.divider.clear();
    this.divider.lineStyle(1, CozyPalette.roseDusty, 0.22);
    this.divider.lineBetween(-halfW + 18, y, halfW - 18, y);
    this.divider.lineStyle(1, 0xffffff, 0.35);
    this.divider.lineBetween(-halfW + 18, y + 1, halfW - 18, y + 1);
  }

  private layoutVitalsRow(): void {
    if (!this.cashCaption || !this.cashValue || !this.statLabels || !this.statValues) return;
    const halfW = this.hudW / 2;
    const halfH = this.hudH / 2;
    const baseY = halfH - 12;

    this.cashCaption.setPosition(-halfW + 20, baseY);
    this.cashValue.setPosition(-halfW + 20, baseY - 15);

    const colW = (this.hudW - 148) / 3;
    const startX = -halfW + 124;
    for (let i = 0; i < 3; i++) {
      const cx = startX + colW * i + colW / 2;
      this.statLabels[i].setPosition(cx, baseY);
      this.statValues[i].setPosition(cx, baseY - 16);
    }
  }

  private paintQueuePill(open: boolean): void {
    if (!this.queuePillBg || !this.queuePillText) return;
    const text = open ? 'Queue · open' : 'Queue · clear';
    this.queuePillText.setText(text);
    this.queuePillText.setStyle({ color: open ? '#3d5a45' : NarrativeTheme.sepiaStr });
    const w = Math.max(102, this.queuePillText.width + 18);
    const h = 22;
    this.queuePillBg.clear();
    const fill = open ? 0xe4ede0 : 0xf0e8e0;
    this.queuePillBg.fillStyle(fill, 0.95);
    this.queuePillBg.fillRoundedRect(-w, 0, w, h, 10);
    this.queuePillBg.lineStyle(1, open ? 0x7a9a80 : NarrativeTheme.woodLight, 0.45);
    this.queuePillBg.strokeRoundedRect(-w, 0, w, h, 10);
    this.queuePillText.setPosition(-9, 4);
  }

  setCafeHud(snapshot: CafeHudSnapshot): void {
    if (!this.headlineText || !this.servedNum || !this.servedDenom) return;
    this.headlineText.setText(snapshot.headline);
    this.servedNum.setText(String(snapshot.served));
    this.servedDenom.setText(`/${snapshot.serveGoal}`);
    this.layoutServedFraction();
    this.paintQueuePill(snapshot.queueOpen);
  }

  /** @deprecated Prefer `setCafeHud` — kept for narrow compatibility */
  setStatus(text: string): void {
    this.setCafeHud({
      headline: text,
      served: 0,
      serveGoal: 3,
      queueOpen: true,
    });
  }

  setHint(text: string): void {
    if (this.hintText) this.hintText.setText(text);
    if (this.hint) this.hint.setVisible(text.length > 0);
  }

  private refreshStats(): void {
    const s = this.gameState.snapshot;
    this.cashValue?.setText(`$${s.cash}`);
    if (this.statValues) {
      this.statValues[0].setText(String(s.belonging));
      this.statValues[1].setText(String(s.communityTrust));
      this.statValues[2].setText(String(s.culturalConfidence));
    }
  }

  private onResize(gameSize: Phaser.Structs.Size): void {
    const w = gameSize.width;
    const h = gameSize.height;
    const hintW = Math.min(560, w - 32);
    const hintH = 44;
    this.hint?.setPosition(w / 2, h - CozySpacing.hintBottom - hintH / 2);
    this.hintFace?.clear();
    if (this.hintFace) {
      drawCozyPromptPlate(this.hintFace, 0, 0, hintW, hintH, 12);
    }
    this.hintText?.setStyle({ wordWrap: { width: hintW - 32 } });

    this.hudW = Math.min(580, w - CozySpacing.hudMarginX * 2);
    this.hudRoot?.setPosition(CozySpacing.hudMarginX + this.hudW / 2, CozySpacing.hudMarginY + this.hudH / 2);

    this.hudFace?.clear();
    if (this.hudFace) {
      drawHudCardFace(this.hudFace, 0, 0, this.hudW, this.hudH, CozyRadius.hudBar);
    }
    this.drawHudShadow();
    this.drawDivider();
    this.headlineText?.setStyle({ wordWrap: { width: this.hudW - 168 } });
    this.layoutVitalsRow();
    this.layoutServedFraction();
  }

  destroy(): void {
    this.scene.scale.off('resize', this.onResize, this);
    this.gameState.events.off('changed', this.refreshStats, this);
    this.popups?.destroy();
    this.hint?.destroy(true);
    this.hudRoot?.destroy(true);
    this.hint = undefined;
    this.hintFace = undefined;
    this.hintText = undefined;
    this.hudRoot = undefined;
    this.hudShadow = undefined;
    this.hudFace = undefined;
    this.headlineText = undefined;
    this.queuePillBg = undefined;
    this.queuePillText = undefined;
    this.servedCaption = undefined;
    this.servedNum = undefined;
    this.servedDenom = undefined;
    this.divider = undefined;
    this.cashCaption = undefined;
    this.cashValue = undefined;
    this.statLabels = undefined;
    this.statValues = undefined;
  }
}

