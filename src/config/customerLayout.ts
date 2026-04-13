/** Shared queue geometry for customers + interaction probes */
export const CUSTOMER_LAYOUT = {
  entrance: { x: 720, y: 384 },
  queueY: 118,
  slotX: (slotIndex: number) => 360 + slotIndex * 78,
  walkInDuration: 750,
  shiftDuration: 550,
  exitDuration: 600,
} as const;
