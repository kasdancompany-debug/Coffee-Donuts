import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Avery — nervous; tea order echoes memory (grandmother beat follows serve in code) */
export const greetC3Script: DialogueGraph = {
  id: 'greet_c3',
  start: 'a0',
  nodes: {
    a0: {
      speaker: 'Avery',
      text:
        'Hi — sorry — hi.\n\n' +
        'Jasmine tea, if you have it. And a plain donut. Plain is… easier. Less to get wrong.',
      next: 'a1',
    },
    a1: {
      speaker: 'Avery',
      text:
        'The smell in here — sweet and sharp — it’s stupid, but it reminds me of someone’s kitchen.\n' +
        'Not mine. Just… someone’s.',
      next: 'a2',
    },
    a2: {
      speaker: 'Li Hua',
      text: 'Something in their voice snags on your own memory.',
      choices: [
        {
          id: 'kind',
          label: '“We’ll keep it simple. You’re safe to be particular here.”',
          next: 'a3a',
          stats: { belonging: 2, trust: 2 },
        },
        {
          id: 'mirror',
          label: '“Jasmine was a staple at my grandmother’s table.”',
          next: 'a3b',
          stats: { culturalConfidence: 2, belonging: 1 },
        },
        {
          id: 'quiet',
          label: 'Nod — let the pause do the work.',
          next: 'a3c',
          stats: { trust: 1, culturalConfidence: 1 },
        },
      ],
    },
    a3a: {
      speaker: 'Avery',
      text:
        'Okay. Okay.\n\n' +
        'That shouldn’t feel like relief, but it does. Thank you.',
      next: 'a4',
    },
    a3b: {
      speaker: 'Avery',
      text:
        'Grandmothers, huh? They always pick the tea that tastes like patience.\n\n' +
        'I miss that — the patience part.',
      next: 'a4',
    },
    a3c: {
      speaker: 'Avery',
      text:
        '…Thanks. Sometimes silence is the kindest thing a place can offer.\n\n' +
        'I’ll wait. No rush.',
      next: 'a4',
    },
    a4: {
      speaker: 'Avery',
      text:
        'Whenever it’s ready, I’m here. Take the time you need — I’m not running away today.',
    },
  },
};
