export interface DialogueChoice {
  id: string;
  label: string;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  text: string;
  /** If omitted, dialogue advances with a single “Continue” */
  choices?: DialogueChoice[];
}
