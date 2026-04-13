import type { DialogueGraph } from '../../../types/dialogueGraph';

export const coffeeScript: DialogueGraph = {
  id: 'coffee_machine',
  start: 'cm1',
  nodes: {
    cm1: {
      speaker: 'Espresso machine',
      text:
        'It hums like a small animal dreaming of pressure and heat.\n' +
        'You promise yourself: tomorrow, you’ll dial the grind one notch finer.',
      next: 'cm2',
    },
    cm2: {
      speaker: 'Li Hua',
      text: '…Okay. One notch. Not ten. Patience is also a recipe.',
      choices: [
        {
          id: 'steady',
          label: 'Commit to the small promise',
          next: 'cm_end',
          stats: { culturalConfidence: 2, trust: 1 },
        },
        {
          id: 'laugh',
          label: 'Laugh at yourself — gently',
          next: 'cm_end',
          stats: { belonging: 2, trust: 1 },
        },
      ],
    },
    cm_end: {
      speaker: 'Li Hua',
      text: 'The dial can wait. You showed up. That counts.',
    },
  },
};
