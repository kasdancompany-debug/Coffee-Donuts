import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Mrs. Pembroke — warm, welcoming */
export const greetC1Script: DialogueGraph = {
  id: 'greet_c1',
  start: 'p0',
  nodes: {
    p0: {
      speaker: 'Mrs. Pembroke',
      text:
        'Good morning. I saw your sign yesterday and told myself I’d come on the first day.\n\n' +
        'Someone has to be the proof that a place can be new and still feel like it belongs here.',
      next: 'p1',
    },
    p1: {
      speaker: 'Mrs. Pembroke',
      text:
        'Black coffee — nothing fancy — and one of those maple old-fashioneds if you’ve got them.\n' +
        'Maple makes a person honest.',
      next: 'p2',
    },
    p2: {
      speaker: 'Li Hua',
      text: 'How do you want to answer her warmth?',
      choices: [
        {
          id: 'grateful',
          label: '“Thank you. That means more than you’d think.”',
          next: 'p3a',
          stats: { belonging: 2, trust: 2 },
        },
        {
          id: 'humble',
          label: '“It’s our first day — we’ll try not to disappoint.”',
          next: 'p3b',
          stats: { culturalConfidence: 1, trust: 1 },
        },
        {
          id: 'bright',
          label: '“Maple honest — I’ll remember that.”',
          next: 'p3c',
          stats: { belonging: 1, culturalConfidence: 2 },
        },
      ],
    },
    p3a: {
      speaker: 'Mrs. Pembroke',
      text:
        'Then we’re already doing fine. Courtesy isn’t performance — it’s practice.\n\n' +
        'I’ll be at the window if you need me to wave you through a rush.',
      next: 'p4',
    },
    p3b: {
      speaker: 'Mrs. Pembroke',
      text:
        'Disappointment isn’t what I’m shopping for, dear. I’m shopping for a corner that remembers me.\n\n' +
        'You’ll mis-pour once. You’ll learn. That’s the whole point of a first day.',
      next: 'p4',
    },
    p3c: {
      speaker: 'Mrs. Pembroke',
      text:
        'Good. A little poetry behind the counter never hurt anybody.\n\n' +
        'Bring me something hot and I’ll bring you patience.',
      next: 'p4',
    },
    p4: {
      speaker: 'Mrs. Pembroke',
      text: 'Whenever you’re ready — I’m not in a hurry. The good days rarely are.',
    },
  },
};
