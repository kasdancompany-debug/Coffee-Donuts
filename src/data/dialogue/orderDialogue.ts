import type { DialogueNode } from '../../types/dialogue';
import type { QueuedCustomer } from '../../types/customer';

/** Café counter serve flow — swap lines or add branches without touching systems */
export function buildOrderDialogue(customer: QueuedCustomer): DialogueNode[] {
  return [
    {
      id: 'greet',
      speaker: customer.displayName,
      text:
        'Morning. Quiet out there — the cold still surprises me, even in April.\n' +
        'Could I get what’s on your board?',
    },
    {
      id: 'lihua_ack',
      speaker: 'Li Hua',
      text:
        'Of course. I can do that. Give me a moment — I’m still learning where everything lives.',
    },
    {
      id: 'ticket',
      speaker: 'Order ticket',
      text: `• ${customer.orderSummary}\n\n(You don’t need to simulate recipes here — this is a promise, not a spreadsheet.)`,
    },
    {
      id: 'serve_choice',
      speaker: 'Li Hua',
      text: 'Steam rises. The little bell by the register gives a soft ping. Ready to hand it over?',
      choices: [
        { id: 'serve', label: 'Serve order' },
        { id: 'small_talk', label: 'Add a kind word' },
      ],
    },
    {
      id: 'after_choice',
      speaker: customer.displayName,
      text:
        'Thank you. Really. It’s nice… to be remembered by taste, not by explanation.',
    },
  ];
}
