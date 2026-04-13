import type { DialogueGraph } from '../../../types/dialogueGraph';

/** Optional — interact with photo after memory resolves */
export const photoFlavorScript: DialogueGraph = {
  id: 'photo_flavor',
  start: 'pf0',
  nodes: {
    pf0: {
      speaker: 'Framed photo',
      text:
        'The glass is cool. The smile in the picture is unhurried — the kind of patience you can’t order online.\n\n' +
        'You straighten the frame anyway. Small rituals. Small anchors.',
    },
  },
};
