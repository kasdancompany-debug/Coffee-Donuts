import Phaser from 'phaser';
import { Fonts, Motion, NarrativeTheme } from '../narrativeTheme';
import { CozyButtonTheme, type CozyButtonVariant } from './cozyButtonTheme';
import { drawCozyButtonDropShadow, paintCozyButtonFace } from './cozyButtonDraw';

export interface CreateCozyButtonOptions {
  width: number;
  height: number;
  label: string;
  variant?: CozyButtonVariant;
  /** Default: display font for primary, body for secondary */
  fontSize?: string;
  fontFamily?: string;
  /** Text color — primary defaults to dark coffee on maple */
  color?: string;
  wordWrapWidth?: number;
  lineSpacing?: number;
  radius?: number;
  /** `padded` = top-left + wrap (dialogue choices); `center` = single-line CTAs */
  labelLayout?: 'center' | 'padded';
  onClick: () => void;
}

/**
 * Reusable handcrafted button: drop shadow + inset face + hover/press + readable label.
 */
export function createCozyButton(scene: Phaser.Scene, options: CreateCozyButtonOptions): Phaser.GameObjects.Container {
  const variant = options.variant ?? 'secondary';
  const r = options.radius ?? CozyButtonTheme.radius;
  const w = options.width;
  const h = options.height;
  const fontSize = options.fontSize ?? '14px';
  const fontFamily = options.fontFamily ?? Fonts.display;
  const color = options.color ?? (variant === 'primary' ? '#2a211c' : NarrativeTheme.inkStr);
  const layout = options.labelLayout ?? 'center';

  const root = scene.add.container(0, 0);

  const shadow = scene.add.graphics();
  drawCozyButtonDropShadow(shadow, 0, 0, w, h, r);

  const face = scene.add.graphics();
  const paint = (state: 'rest' | 'hover' | 'pressed'): void => {
    face.clear();
    paintCozyButtonFace(face, 0, 0, w, h, r, variant, state);
  };
  paint('rest');

  const label = scene.add
    .text(0, 0, options.label, {
      fontFamily: fontFamily,
      fontSize,
      color,
      align: layout === 'padded' ? 'left' : 'center',
      wordWrap: options.wordWrapWidth ? { width: options.wordWrapWidth } : undefined,
      lineSpacing: options.lineSpacing ?? 2,
    })
    .setOrigin(layout === 'padded' ? 0 : 0.5, layout === 'padded' ? 0 : 0.5);

  if (layout === 'padded') {
    label.setPosition(-w / 2 + CozyButtonTheme.padX, -h / 2 + CozyButtonTheme.padY);
  }

  const slX = CozyButtonTheme.hitSlopX;
  const slY = CozyButtonTheme.hitSlopY;
  const zone = scene.add
    .rectangle(0, 0, w + slX, h + slY, 0, 0)
    .setInteractive({ useHandCursor: true });

  zone.on('pointerover', () => {
    paint('hover');
    scene.tweens.add({
      targets: root,
      scaleX: 1.025,
      scaleY: 1.025,
      duration: Motion.buttonHover.duration,
      ease: Motion.buttonHover.ease,
    });
  });
  zone.on('pointerout', () => {
    paint('rest');
    scene.tweens.add({
      targets: root,
      scaleX: 1,
      scaleY: 1,
      duration: Motion.buttonHover.duration,
      ease: Motion.buttonHover.ease,
    });
  });
  zone.on('pointerdown', () => {
    paint('pressed');
    scene.tweens.add({
      targets: root,
      scaleX: 0.985,
      scaleY: 0.985,
      duration: 70,
      ease: 'Sine.easeOut',
    });
  });
  zone.on('pointerup', () => {
    paint('hover');
    scene.tweens.add({
      targets: root,
      scaleX: 1.025,
      scaleY: 1.025,
      duration: 90,
      ease: 'Sine.easeOut',
    });
    options.onClick();
  });

  root.add([shadow, face, label, zone]);
  return root;
}
