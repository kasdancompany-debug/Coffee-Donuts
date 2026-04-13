import type { DialogueGraph } from '../../../types/dialogueGraph';
import { memoryScript } from './memory.graph';
import { coffeeScript } from './coffee.graph';
import { introFirstDayScript } from './introFirstDay.graph';
import { greetC1Script } from './greetC1.graph';
import { greetC2Script } from './greetC2.graph';
import { greetC3Script } from './greetC3.graph';
import { photoFlavorScript } from './photoFlavor.graph';

/**
 * Register every script here so scenes can open dialogue by string id only.
 * To add a scene: create `yourScene.graph.ts`, export a `DialogueGraph`, then add it below.
 */
export const DIALOGUE_SCRIPTS: Record<string, DialogueGraph> = {
  [memoryScript.id]: memoryScript,
  [coffeeScript.id]: coffeeScript,
  [introFirstDayScript.id]: introFirstDayScript,
  [greetC1Script.id]: greetC1Script,
  [greetC2Script.id]: greetC2Script,
  [greetC3Script.id]: greetC3Script,
  [photoFlavorScript.id]: photoFlavorScript,
};

export function getDialogueScript(id: string): DialogueGraph | undefined {
  return DIALOGUE_SCRIPTS[id];
}
