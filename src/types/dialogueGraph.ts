/**
 * Data-driven branching dialogue. Scenes reference a script `id` only; all copy and
 * branches live under `src/data/dialogue/scripts/`.
 */

/** Deltas applied when a choice is taken (`trust` maps to `communityTrust` in save state) */
export interface DialogueStatDelta {
  belonging?: number;
  trust?: number;
  culturalConfidence?: number;
}

export interface DialogueGraphChoice {
  id: string;
  label: string;
  /** Node id to enter after this choice */
  next: string;
  /** Optional narrative stat changes */
  stats?: DialogueStatDelta;
}

export interface DialogueGraphNode {
  speaker: string;
  /** Full line as written in data; shown with a typewriter reveal */
  text: string;
  /**
   * After the player hits Continue (no choices on this node).
   * If omitted and there are no choices, the script ends.
   */
  next?: string;
  /** If present, shown only after text is fully revealed */
  choices?: DialogueGraphChoice[];
}

export interface DialogueGraph {
  /** Registry key, e.g. `memory_scene` */
  id: string;
  /** Entry node id */
  start: string;
  nodes: Record<string, DialogueGraphNode>;
}
