import Phaser from 'phaser';

/** Used for telemetry, UI styling, and save-game hooks */
export type InteractableKind =
  | 'customer'
  | 'counter'
  | 'coffee_machine'
  | 'exit_door'
  | 'photo'
  | 'custom';

/**
 * Every interactable exposes the same contract so scenes stay thin and
 * new objects (props, NPCs, doors) stay data-driven.
 */
export interface Interactable {
  readonly id: string;
  readonly kind: InteractableKind;
  /** Higher wins when the probe overlaps multiple zones (default 0) */
  readonly priority: number;
  /** World-space hit area (usually stable each frame; may move for NPCs) */
  getBounds(): Phaser.Geom.Rectangle;
  /** Whether this object can be focused right now */
  isEnabled(): boolean;
  /** Short line beside the `[E]` affordance */
  getPrompt(): string;
  /** Invoked once when the player presses interact on this target */
  interact(): void;
}
