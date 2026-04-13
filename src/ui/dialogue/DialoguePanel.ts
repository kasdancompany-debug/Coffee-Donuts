import Phaser from 'phaser';
import { NarrativeTheme } from '../narrativeTheme';
import { StyleTokens } from '../styleTokens';
import { CozyPalette, CozyTypography, Fonts } from '../visualTheme';
import { DialogueLayout, type DialogueLayoutComputed } from './dialogueLayout';
import {
  drawDialoguePanelShadow,
  drawDialoguePaperFace,
  drawMemoryDialoguePaperFace,
} from './drawDialoguePaper';

/**
 * Reusable branching-dialogue chrome: shadow, faux-paper face, speaker rule, body + footer slots.
 * Sizes come from `computeDialogueLayout` so copy never hugs the frame.
 */
export class DialoguePanel extends Phaser.GameObjects.Container {
  readonly layout: DialogueLayoutComputed;
  readonly speakerText: Phaser.GameObjects.Text;
  readonly bodyText: Phaser.GameObjects.Text;
  readonly footer: Phaser.GameObjects.Container;

  constructor(scene: Phaser.Scene, layout: DialogueLayoutComputed, speakerLabel: string) {
    super(scene, 0, 0);

    this.layout = layout;
    const L = DialogueLayout;
    const { panelW, panelH, innerW, speakerTop, bodyTop, accentLineY, footerCenterY } = layout;
    const leftX = -panelW / 2 + L.outerPad;

    const shadow = scene.add.graphics();
    drawDialoguePanelShadow(shadow, 0, 0, panelW + 12, panelH + 12, L.panelRadius);
    this.add(shadow);

    const face = scene.add.graphics();
    if (layout.presentation === 'memory') {
      drawMemoryDialoguePaperFace(face, 0, 0, panelW, panelH, L.panelRadius);
    } else {
      drawDialoguePaperFace(face, 0, 0, panelW, panelH, L.panelRadius);
    }
    this.add(face);

    const accent = scene.add.graphics();
    const accentColor =
      layout.presentation === 'memory' ? StyleTokens.memory.dialogueFrame : CozyPalette.roseDusty;
    accent.lineStyle(2, accentColor, layout.presentation === 'memory' ? 0.42 : 0.48);
    accent.lineBetween(leftX, accentLineY + 1, leftX + innerW, accentLineY + 1);
    this.add(accent);

    const speakerStyle =
      layout.presentation === 'memory'
        ? {
            fontFamily: Fonts.display,
            fontSize: CozyTypography.memoryDialogueSpeaker,
            color: StyleTokens.memory.speakerWarmStr,
            fontStyle: 'italic' as const,
            wordWrap: { width: innerW },
          }
        : {
            fontFamily: Fonts.display,
            fontSize: CozyTypography.dialogueSpeaker,
            color: StyleTokens.text.speakerRoseStr,
            fontStyle: 'italic' as const,
            wordWrap: { width: innerW },
          };

    this.speakerText = scene.add.text(leftX, speakerTop, speakerLabel, speakerStyle).setOrigin(0, 0);

    const bodyFont =
      layout.presentation === 'memory' ? CozyTypography.memoryDialogueBody : CozyTypography.dialogueBody;

    this.bodyText = scene.add
      .text(leftX, bodyTop, '', {
        fontFamily: Fonts.body,
        fontSize: bodyFont,
        color: NarrativeTheme.inkStr,
        wordWrap: { width: innerW },
        lineSpacing: layout.bodyLineSpacing,
      })
      .setOrigin(0, 0);

    this.footer = scene.add.container(0, footerCenterY);

    this.add([this.speakerText, this.bodyText, this.footer]);
  }
}
