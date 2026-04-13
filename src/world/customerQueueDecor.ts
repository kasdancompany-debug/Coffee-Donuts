import Phaser from 'phaser';
import { CUSTOMER_LAYOUT } from '../config/customerLayout';
import { Depth } from '../config/constants';

/** Faint footprints — clarifies where the line forms without adding gameplay colliders */
export function drawQueueSlotHints(scene: Phaser.Scene): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics().setDepth(Depth.npc - 1);
  for (let i = 0; i < 3; i++) {
    const x = CUSTOMER_LAYOUT.slotX(i);
    const y = CUSTOMER_LAYOUT.queueY + 8;
    g.fillStyle(0x5c4a3e, 0.07);
    g.fillEllipse(x, y, 40, 15);
    g.lineStyle(1, 0x9a8268, 0.18);
    g.strokeEllipse(x, y, 40, 15);
  }
  return g;
}
