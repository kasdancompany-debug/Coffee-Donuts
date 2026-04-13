import Phaser from 'phaser';
import type { Interactable } from './types';

/**
 * Central registry for E-key interaction. Uses the player **interaction probe**
 * (see `PlayerController.getInteractionProbe`) so facing matters.
 *
 * When multiple zones overlap, higher `priority` wins; ties go to the most
 * recently registered interactable.
 *
 * Embedded previews may omit a keyboard plugin — `update` becomes a no-op until
 * a real browser provides keys (click/touch fallback can be added later).
 */
export class InteractionSystem {
  private interactKey?: Phaser.Input.Keyboard.Key;
  private readonly items: Interactable[] = [];

  constructor(
    scene: Phaser.Scene,
    private readonly getInteractionPoint: () => { x: number; y: number }
  ) {
    const kb = scene.input.keyboard;
    if (kb) {
      this.interactKey = kb.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    }
  }

  register(interactable: Interactable): void {
    this.items.push(interactable);
  }

  unregister(id: string): void {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx >= 0) this.items.splice(idx, 1);
  }

  clear(): void {
    this.items.length = 0;
  }

  /** Top interactable under the probe, if any */
  getFocusedInteractable(): Interactable | null {
    return this.pickInteractable();
  }

  /** Prompt for UI (small `[E]` line) */
  getActivePrompt(): string | null {
    const top = this.pickInteractable();
    return top?.getPrompt() ?? null;
  }

  update(): void {
    if (!this.interactKey) return;
    if (!Phaser.Input.Keyboard.JustDown(this.interactKey)) return;
    const top = this.pickInteractable();
    if (top?.isEnabled()) {
      top.interact();
    }
  }

  destroy(): void {
    this.interactKey?.destroy();
  }

  private pickInteractable(): Interactable | null {
    const pos = this.getInteractionPoint();
    const candidates = this.items.filter((i) => {
      if (!i.isEnabled()) return false;
      return Phaser.Geom.Rectangle.Contains(i.getBounds(), pos.x, pos.y);
    });
    if (candidates.length === 0) return null;

    return candidates.reduce((best, cur) => {
      if (cur.priority !== best.priority) {
        return cur.priority > best.priority ? cur : best;
      }
      return this.items.indexOf(cur) > this.items.indexOf(best) ? cur : best;
    });
  }
}
