import Phaser from 'phaser';
import { Fonts, NarrativeTheme } from '../narrativeTheme';
import { StyleTokens } from '../styleTokens';
import { CozyTypography } from '../visualTheme';
import { measureWrappedText } from './textMeasure';

/**
 * Branching dialogue layout — 12px base grid with 8px fine adjustments.
 * All insets and gaps derive from these tokens so spacing stays consistent.
 */

export const DialogueLayout = {
  /** Base unit (px) */
  unit: 12,
  /** Outer padding inside the paper panel (panel edge → content) */
  outerPad: 28,
  /** Space below speaker name before accent rule */
  speakerToAccent: 10,
  /** Accent line thickness */
  accentStroke: 2,
  /** Space below accent before body copy */
  accentToBody: 14,
  /** Space between body block and choices / continue */
  bodyToFooter: 26,
  /** Space between stacked choice rows */
  choiceGap: 14,
  /** Minimum tap height per choice */
  choiceMinHeight: 52,
  /** Horizontal padding inside a choice button */
  choicePadX: 18,
  /** Vertical padding inside a choice button */
  choicePadY: 14,
  /** Continue primary button */
  continueWidth: 192,
  continueHeight: 48,
  /** Max panel width (paper) */
  maxPanelWidth: 720,
  /** Minimum width on very narrow viewports */
  minPanelWidth: 300,
  /** Side margin from screen edge to panel */
  screenEdgeMargin: 40,
  /** Corner radius — paper */
  panelRadius: 20,
  /** Corner radius — choice chips */
  choiceRadius: 14,
  /** Body line spacing (px) */
  bodyLineSpacing: 10,
  /** Choice line spacing */
  choiceLineSpacing: 5,
} as const;

export type DialogueLayoutComputed = {
  panelW: number;
  panelH: number;
  innerW: number;
  choiceTextMaxWidth: number;
  speakerBlockH: number;
  bodyBlockH: number;
  footerBlockH: number;
  /** Top edge of speaker text (container space, origin center) */
  speakerTop: number;
  /** Top edge of body text */
  bodyTop: number;
  /** Center Y of footer stack */
  footerCenterY: number;
  /** Y position for rose accent line (horizontal rule) */
  accentLineY: number;
  bodyLineSpacing: number;
  presentation: 'default' | 'memory';
};

/**
 * Computes panel size and vertical positions from copy — keeps text off edges and balances whitespace.
 */
export function computeDialogueLayout(
  scene: Phaser.Scene,
  params: {
    speaker: string;
    body: string;
    choiceLabels?: string[];
    /** When true, footer is a single Continue control */
    useContinueButton: boolean;
    presentation?: 'default' | 'memory';
  }
): DialogueLayoutComputed {
  const L = DialogueLayout;
  const presentation = params.presentation ?? 'default';
  const bodyLineSpacing = presentation === 'memory' ? 13 : L.bodyLineSpacing;
  const panelW = Phaser.Math.Clamp(
    scene.scale.width - L.screenEdgeMargin,
    L.minPanelWidth,
    L.maxPanelWidth
  );
  const innerW = panelW - 2 * L.outerPad;
  const choiceTextMaxWidth = innerW - 2 * L.choicePadX;

  const speakerStyle: Phaser.Types.GameObjects.Text.TextStyle = {
    fontFamily: Fonts.display,
    fontSize: presentation === 'memory' ? CozyTypography.memoryDialogueSpeaker : CozyTypography.dialogueSpeaker,
    color:
      presentation === 'memory'
        ? StyleTokens.memory.speakerWarmStr
        : StyleTokens.text.speakerRoseStr,
    fontStyle: 'italic',
    wordWrap: { width: innerW },
  };
  const speakerM = measureWrappedText(scene, params.speaker, speakerStyle);

  const bodyStyle: Phaser.Types.GameObjects.Text.TextStyle = {
    fontFamily: Fonts.body,
    fontSize: presentation === 'memory' ? CozyTypography.memoryDialogueBody : CozyTypography.dialogueBody,
    color: NarrativeTheme.inkStr,
    wordWrap: { width: innerW },
    lineSpacing: bodyLineSpacing,
  };
  const bodyM = measureWrappedText(scene, params.body, bodyStyle);

  const choiceStyle: Phaser.Types.GameObjects.Text.TextStyle = {
    fontFamily: Fonts.body,
    fontSize: CozyTypography.dialogueChoice,
    color: NarrativeTheme.inkStr,
    wordWrap: { width: choiceTextMaxWidth },
    lineSpacing: L.choiceLineSpacing,
  };

  let footerBlockH = 0;
  const labels = params.choiceLabels ?? [];
  if (labels.length > 0) {
    for (const label of labels) {
      const m = measureWrappedText(scene, label, choiceStyle);
      footerBlockH += Math.max(L.choiceMinHeight, m.height + 2 * L.choicePadY);
    }
    footerBlockH += (labels.length - 1) * L.choiceGap;
  } else if (params.useContinueButton) {
    footerBlockH = L.continueHeight;
  }

  const gapSpeakerToBody = L.speakerToAccent + L.accentStroke + L.accentToBody;
  const panelH =
    L.outerPad +
    speakerM.height +
    gapSpeakerToBody +
    bodyM.height +
    L.bodyToFooter +
    footerBlockH +
    L.outerPad;

  const speakerTop = -panelH / 2 + L.outerPad;
  const accentLineY = speakerTop + speakerM.height + L.speakerToAccent;
  const bodyTop = accentLineY + L.accentStroke + L.accentToBody;
  const footerTop = bodyTop + bodyM.height + L.bodyToFooter;
  const footerCenterY = footerTop + footerBlockH / 2;

  return {
    panelW,
    panelH,
    innerW,
    choiceTextMaxWidth,
    speakerBlockH: speakerM.height,
    bodyBlockH: bodyM.height,
    footerBlockH,
    speakerTop,
    bodyTop,
    footerCenterY,
    accentLineY,
    bodyLineSpacing,
    presentation,
  };
}
