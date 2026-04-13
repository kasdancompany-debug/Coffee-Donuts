import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Triggered after serving customer c3 (Avery) — Li Hua’s grandmother */
export const memoryScript: DialogueGraph = {
  id: 'memory_scene',
  start: 'm0',
  nodes: {
    m0: {
      speaker: 'Memory — steam and jasmine',
      text:
        'Her kitchen was never quiet —\n' +
        'not with the kettle,\n' +
        'not with the radio murmuring weather you couldn’t trust.\n\n' +
        'She’d pour jasmine tea into the chipped cup\n' +
        'like it was a ceremony you didn’t have to earn.',
      next: 'm1',
    },
    m1: {
      speaker: 'Grandmother (memory)',
      text:
        '“Li Hua,” she’d say —\n' +
        'your name like a small anchor —\n' +
        '“the dough forgives you if you fold with patience.”\n\n' +
        'Flour on her sleeves.\n' +
        'Sugar on your cheek from a joke you didn’t quite translate.',
      next: 'm2',
    },
    m2: {
      speaker: 'Li Hua (younger, in memory)',
      text:
        'I wanted to be fast. Fast meant grown-up. Fast meant safe.\n' +
        'She wanted me to be accurate — because accuracy is how love survives a new country.',
      next: 'm3',
    },
    m3: {
      speaker: 'Li Hua',
      text: 'The memory tightens — sweet, sharp. What do you hold onto?',
      choices: [
        {
          id: 'recipe',
          label: 'Her hands — how they never rushed the pour',
          next: 'm4a',
          stats: { belonging: 3, culturalConfidence: 2 },
        },
        {
          id: 'voice',
          label: 'Her voice — steady when mine shook on new words',
          next: 'm4b',
          stats: { trust: 2, belonging: 2 },
        },
      ],
    },
    m4a: {
      speaker: 'Li Hua',
      text:
        'Patience isn’t passive. It’s a practice you can bring behind a counter —\n' +
        'measuring syrup, remembering a name, letting someone be nervous without fixing them.',
      next: 'm5',
    },
    m4b: {
      speaker: 'Li Hua',
      text:
        'Language isn’t only vocabulary. It’s courage in the mouth.\n' +
        'She gave me that courage by not laughing when I tripped — only nodding, like I was still worth listening to.',
      next: 'm5',
    },
    m5: {
      speaker: 'Grandmother (memory)',
      text:
        '“You will serve many strangers,” she told me once, half-teasing, half-serious.\n' +
        '“Be kind — but do not disappear. Your presence is also part of the meal.”',
      next: 'm6',
    },
    m6: {
      speaker: 'Li Hua',
      text: 'The café air returns — wood, sugar, machine-oil. But she’s still here, threaded through.',
      choices: [
        {
          id: 'carry',
          label: 'Carry her forward — let the work be the tribute',
          next: 'm7a',
          stats: { culturalConfidence: 3, belonging: 2 },
        },
        {
          id: 'grieve',
          label: 'Let the ache sit beside you — it’s honest',
          next: 'm7b',
          stats: { belonging: 3, trust: 1 },
        },
      ],
    },
    m7a: {
      speaker: 'Li Hua',
      text:
        'This shop can be a kitchen in its own way — a place where patience becomes routine,\n' +
        'and routine becomes belonging.',
      next: 'm8',
    },
    m7b: {
      speaker: 'Li Hua',
      text:
        'Missing her doesn’t weaken the work. It names why the work matters —\n' +
        'because someone once fed you when the world felt too loud.',
      next: 'm8',
    },
    m8: {
      speaker: 'Li Hua',
      text:
        'You exhale.\n' +
        'The memory loosens its grip —\n' +
        'not gone, just settled.\n\n' +
        'Outside, the boreal dusk waits.\n' +
        'Inside, you’re still here —\n' +
        'and that counts.',
    },
  },
};
