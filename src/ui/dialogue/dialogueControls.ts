import Phaser from 'phaser';
import { Fonts } from '../narrativeTheme';
import { CozyTypography } from '../visualTheme';
import { createCozyButton } from '../components/CozyButton';
import { CozyButtonTheme } from '../components/cozyButtonTheme';
import { DialogueLayout } from './dialogueLayout';

/**
 * Dialogue “Continue” — maple primary CTA (shared handcrafted style).
 */
export function createContinueButton(
  scene: Phaser.Scene,
  onClick: () => void
): Phaser.GameObjects.Container {
  const L = DialogueLayout;
  return createCozyButton(scene, {
    width: L.continueWidth,
    height: L.continueHeight,
    label: 'Continue',
    variant: 'primary',
    fontSize: CozyTypography.dialogueChoice,
    radius: CozyButtonTheme.radiusLg,
    onClick,
  });
}

export type ChoiceRowHandle = { container: Phaser.GameObjects.Container; height: number };

/**
 * Full-width choice row — cream secondary, left-padded wrapped copy.
 */
export function createChoiceRow(
  scene: Phaser.Scene,
  label: string,
  rowInnerWidth: number,
  choiceTextMaxWidth: number,
  onClick: () => void
): ChoiceRowHandle {
  const L = DialogueLayout;
  const rowW = rowInnerWidth;

  const probe = scene.add
    .text(0, 0, label, {
      fontFamily: Fonts.body,
      fontSize: CozyTypography.dialogueChoice,
      wordWrap: { width: choiceTextMaxWidth },
      lineSpacing: L.choiceLineSpacing,
    })
    .setOrigin(0, 0);
  const textH = Math.max(probe.height, 18);
  probe.destroy();

  const bh = Math.max(L.choiceMinHeight, textH + 2 * L.choicePadY);

  const container = createCozyButton(scene, {
    width: rowW,
    height: bh,
    label,
    variant: 'secondary',
    fontFamily: Fonts.body,
    fontSize: CozyTypography.dialogueChoice,
    wordWrapWidth: choiceTextMaxWidth,
    lineSpacing: L.choiceLineSpacing,
    labelLayout: 'padded',
    radius: L.choiceRadius,
    onClick,
  });

  return { container, height: bh };
}
