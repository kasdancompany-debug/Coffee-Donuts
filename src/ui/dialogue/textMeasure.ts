import Phaser from 'phaser';

export type TextMeasureStyle = Phaser.Types.GameObjects.Text.TextStyle;

/**
 * Measures wrapped text height/width without leaving stray objects (destroys temp text).
 */
export function measureWrappedText(
  scene: Phaser.Scene,
  content: string,
  style: TextMeasureStyle
): { width: number; height: number } {
  if (!content.length) {
    return { width: 0, height: 0 };
  }
  const t = scene.add.text(0, 0, content, style);
  const b = t.getBounds();
  const out = { width: b.width, height: b.height };
  t.destroy();
  return out;
}
