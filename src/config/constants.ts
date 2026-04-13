/** Scene keys — match class names for debugging */
export const SceneKey = {
  Boot: 'SceneBoot',
  Preload: 'ScenePreload',
  CafeDay1: 'SceneCafeDay1',
  Memory: 'SceneMemory',
  /** Short warm interlude — distinct from dialogue-heavy `SceneMemory` */
  FoodMemory: 'SceneFoodMemory',
  EndDay: 'SceneEndDay',
} as const;

/** Registry keys for narrative flags + serialized snapshots */
export const RegistryKey = {
  memoryComplete: 'memoryComplete',
  customersServedTotal: 'customersServedTotal',
  pendingReturnFromMemory: 'pendingReturnFromMemory',
  /** Legacy — food interlude no longer triggered from Day 1 narrative */
  warmMemoryPlayed: 'warmMemoryPlayed',
  /** Intro dialogue for “First Day Open” — plays once per slice run until reset */
  introFirstDayPlayed: 'introFirstDayPlayed',
  pendingReturnFromFoodMemory: 'pendingReturnFromFoodMemory',
  gameStateManager: 'gameStateManager',
  gameStats: 'gameStats',
} as const;

/** First-time narrative hooks (match `customers.json` ids) */
export const NarrativeTrigger = {
  /** After serving Avery (c3) — grandmother memory (`SceneMemory`) if not yet complete */
  grandmotherMemoryAfterCustomerId: 'c3',
} as const;

/** Depth ordering for drop-in art later */
export const Depth = {
  floor: 0,
  /** Café interior paint order — keep below `npc` (20) for top-down readability */
  cafeWall: 1,
  cafeFloorDetail: 2,
  cafeGroundShadow: 3,
  cafeRug: 4,
  cafeWallMounted: 5,
  cafeFurniture: 6,
  cafeSurfaceProps: 7,
  /** Counter / machine / door labels */
  cafeLabels: 8,
  cafeSteam: 9,
  cafeLampGlow: 10,
  /** Warm center wash + fake lamp pools — below dust, above furniture */
  cafeAmbientGradient: 11,
  /** Sparse dust motes — same layer as legacy `atmosphere` */
  cafeMotes: 12,
  atmosphere: 12,
  /** Corner vignette — above motes, still below NPCs */
  cafeVignette: 14,
  decor: 5,
  counter: 10,
  npc: 20,
  player: 30,
  memoryBg: 0,
  memoryAtmosphere: 3,
  memoryPlayer: 25,
  memoryText: 40,
  /** Memory scene — back → front (separate scene stack) */
  memoryParallaxFar: 0,
  memoryParallaxMid: 1,
  memoryBackdropBase: 2,
  memoryWarmHalo: 3,
  memoryBloom: 4,
  memoryEmbers: 5,
  memorySoftFrame: 6,
  memoryTitle: 8,
  ui: 100,
} as const;
