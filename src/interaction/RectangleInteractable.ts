import Phaser from 'phaser';
import type { Interactable, InteractableKind } from './types';

export interface RectangleInteractableConfig {
  id: string;
  kind: InteractableKind;
  /** Static or moving hitbox */
  getBounds: () => Phaser.Geom.Rectangle;
  getPrompt: () => string;
  isEnabled: () => boolean;
  onInteract: () => void;
  priority?: number;
}

/**
 * Generic zone-based interactable (counter, door, machine, photo, etc.).
 */
export class RectangleInteractable implements Interactable {
  readonly id: string;
  readonly kind: InteractableKind;
  readonly priority: number;

  private readonly getBoundsFn: () => Phaser.Geom.Rectangle;
  private readonly getPromptFn: () => string;
  private readonly isEnabledFn: () => boolean;
  private readonly onInteractFn: () => void;

  constructor(config: RectangleInteractableConfig) {
    this.id = config.id;
    this.kind = config.kind;
    this.priority = config.priority ?? 0;
    this.getBoundsFn = config.getBounds;
    this.getPromptFn = config.getPrompt;
    this.isEnabledFn = config.isEnabled;
    this.onInteractFn = config.onInteract;
  }

  getBounds(): Phaser.Geom.Rectangle {
    return this.getBoundsFn();
  }

  isEnabled(): boolean {
    return this.isEnabledFn();
  }

  getPrompt(): string {
    return this.getPromptFn();
  }

  interact(): void {
    this.onInteractFn();
  }
}
