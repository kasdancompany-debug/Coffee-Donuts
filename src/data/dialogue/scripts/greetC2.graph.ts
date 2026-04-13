import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Jordan — skeptical, slightly dismissive */
export const greetC2Script: DialogueGraph = {
  id: 'greet_c2',
  start: 'j0',
  nodes: {
    j0: {
      speaker: 'Jordan',
      text:
        'Another new spot. Cute sign.\n\n' +
        'I’ll take a large latte — extra hot. If it’s lukewarm I’m not pretending it’s fine.',
      next: 'j1',
    },
    j1: {
      speaker: 'Li Hua',
      text: 'They’re watching how steady your voice is.',
      choices: [
        {
          id: 'steady',
          label: '“Extra hot. Noted. I’ll call you when it’s ready.”',
          next: 'j2a',
          stats: { trust: 2, culturalConfidence: 1 },
        },
        {
          id: 'boundary',
          label: '“We’ll remake it if it’s wrong. No performance needed.”',
          next: 'j2b',
          stats: { belonging: 1, trust: 2 },
        },
        {
          id: 'soft',
          label: '“Rough morning?”',
          next: 'j2c',
          stats: { belonging: 2 },
        },
      ],
    },
    j2a: {
      speaker: 'Jordan',
      text:
        'All right. Professional. I like professional — it saves us both a speech.\n\n' +
        'Don’t decorate the cup like it’s a birthday cake. I’m not here for theater.',
      next: 'j3',
    },
    j2b: {
      speaker: 'Jordan',
      text:
        '…Fair. Most places want applause for doing the bare minimum.\n\n' +
        'If you mean it, I’ll remember that — but I won’t thank you for basic decency. That’s the deal.',
      next: 'j3',
    },
    j2c: {
      speaker: 'Jordan',
      text:
        'Ha. Yeah. You could say that.\n\n' +
        'Don’t mistake me — I want you to succeed. I’m just done being “pleasant” about mediocrity.',
      next: 'j3',
    },
    j3: {
      speaker: 'Jordan',
      text: 'Go on. Surprise me — or don’t. I’ll know either way.',
    },
  },
};
