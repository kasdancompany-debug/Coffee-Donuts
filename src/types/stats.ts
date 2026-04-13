/** Narrative / progression stats — bounded for UI and future save games */
export interface GameStats {
  belonging: number;
  communityTrust: number;
  culturalConfidence: number;
  cash: number;
}

export type StatKey = keyof GameStats;

export const STAT_KEYS: StatKey[] = [
  'belonging',
  'communityTrust',
  'culturalConfidence',
  'cash',
];
