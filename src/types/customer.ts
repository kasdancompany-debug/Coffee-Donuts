export type CustomerId = string;

/** Authoring temperament — influences default reaction when served */
export type CustomerMood = 'calm' | 'neutral' | 'anxious';

/** Brief feedback after serving (before the guest leaves) */
export type CustomerReaction = 'happy' | 'neutral' | 'unhappy';

/** Static data from JSON / tools */
export interface CustomerDefinition {
  id: CustomerId;
  displayName: string;
  mood: CustomerMood;
  /** Short line for tickets and UI */
  orderSummary: string;
  /**
   * Optional `BranchingDialogueSystem` script id for a future greet / banter beat.
   * Empty string = serve panel only for MVP.
   */
  dialogueTreeId: string;
}

export type CustomerOrder = CustomerDefinition;

export type CustomerState =
  | 'approaching'
  | 'queued'
  | 'at_counter'
  | 'served';

export interface QueuedCustomer extends CustomerDefinition {
  state: CustomerState;
  /** Movement / spawn (managed by CustomerManager) */
  spawnPhase: 'pending' | 'walking' | 'idle';
  /** Visual slot 0 = front of line (at counter) */
  slotIndex: number;
  /** World position for tweens */
  x: number;
  y: number;
  /** Shown after serve until exit animation */
  reaction: CustomerReaction | null;
}
