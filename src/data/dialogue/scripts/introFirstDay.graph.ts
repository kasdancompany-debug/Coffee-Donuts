import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Empty café — opening beat before the queue moves */
export const introFirstDayScript: DialogueGraph = {
  id: 'intro_first_day',
  start: 'i0',
  nodes: {
    i0: {
      speaker: 'The café (empty)',
      text:
        'Steam ghosts along the glass. The chairs are still pushed in — polite, uncertain.\n\n' +
        'You wrote “OPEN” on the chalkboard like a promise you could erase.',
      next: 'i1',
    },
    i1: {
      speaker: 'Li Hua',
      text:
        'First day. The espresso machine hums like an animal waking up.\n' +
        'Outside, the street sounds thin — one car, one bird, one door closing somewhere else.',
      next: 'i2',
    },
    i2: {
      speaker: 'Li Hua',
      text:
        'You smooth the counter until your palms remember the grain.\n\n' +
        'Then: footsteps. The day begins with a face you don’t know yet.',
    },
  },
};
