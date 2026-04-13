/**
 * Authoring reference — “First Day Open” (Day 1 playable level).
 * Gameplay copy lives in `src/data/dialogue/scripts/*.graph.ts`, `customers.json`, `endDay.ts`.
 *
 * STRUCTURE
 * 1. Intro — empty café (`intro_first_day`)
 * 2. Customer 1 — warm / welcoming (`greet_c1`) — order: black coffee + maple old-fashioned
 * 3. Customer 2 — skeptical (`greet_c2`) — order: large latte, extra hot
 * 4. Customer 3 — uneasy; serving completes → grandmother memory (`memory_scene`) — order: jasmine tea + plain donut
 * 5. End of day — `END_DAY_*` in `endDay.ts`
 *
 * MEMORY TRIGGER
 * — Fires immediately after a successful serve of customer id `c3` (Avery), if `memoryComplete` is still false.
 * — Launches `SceneMemory` (branching script id `memory_scene`).
 *
 * STAT NOTES
 * — Dialogue choices apply optional `DialogueStatDelta` (belonging, trust→communityTrust, culturalConfidence).
 * — Serving still applies base `recordCustomerServed` + kind-word bonuses from the serve panel.
 */

export const FIRST_DAY_LEVEL_ID = 'first_day_open';

export const FIRST_DAY_CUSTOMER_ORDER_DATA = {
  c1: {
    displayName: 'Mrs. Pembroke',
    mood: 'calm' as const,
    orderSummary: 'Black coffee, one maple old-fashioned',
    dialogueTreeId: 'greet_c1',
  },
  c2: {
    displayName: 'Jordan',
    mood: 'neutral' as const,
    orderSummary: 'Large latte, extra hot',
    dialogueTreeId: 'greet_c2',
  },
  c3: {
    displayName: 'Avery',
    mood: 'anxious' as const,
    orderSummary: 'Jasmine tea, one plain donut',
    dialogueTreeId: 'greet_c3',
  },
} as const;
