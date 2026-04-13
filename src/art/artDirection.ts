/**
 * Coffee & Donuts — placeholder art direction (vertical slice)
 * =============================================================
 *
 * **Mood:** Cozy, painterly, warm Northern small-town café — late-afternoon light,
 * worn wood, cream walls, a hint of cool window glass. Think: boreal dusk outside,
 * amber and steam inside. Shapes stay **soft** (rounded rects, lo-fi gradients) so
 * final illustrated sprites can drop in without fighting sharp vector edges.
 *
 * **Concept art alignment:** Key art drives **tone** (warm cream, honey wood, maple
 * amber, handcrafted signage feeling, illustrated softness). These tokens translate
 * that mood into procedural blocks — **not** literal copies of the illustration.
 * When illustrated sprites land, replace **textures only** — keep `PLACEHOLDER_CONTRACT`
 * sizes and anchor points.
 *
 * **UI:** Narrative panels already use `src/ui/narrativeTheme.ts` (paper + wood).
 * Do not fork UI colors here; import `NarrativeTheme` if you need UI-adjacent props.
 */

import { Depth } from '../config/constants';
import { StyleTokens } from '../ui/styleTokens';

const W = StyleTokens.world;
const Pr = StyleTokens.primary;
const Ac = StyleTokens.accent;

/** Registry keys for generated bitmaps — swap final PNGs/atlases under same keys later. */
export const PlaceholderTextureKey = {
  player: 'art_ph_player',
  npc: (id: string) => `art_ph_npc_${id}`,
} as const;

/**
 * **Layout contract — do not change without updating physics / interaction zones.**
 * Final art must fit these pixel dimensions (trim transparent padding inside if needed).
 */
export const PLACEHOLDER_CONTRACT = {
  world: { width: 800, height: 500 },
  /** Player `generateTexture` size — matches Arcade body offset in PlayerController */
  player: { width: 32, height: 32, body: { w: 22, h: 22, ox: 3, oy: 3 } },
  /** NPC standing icon — same footprint as current queue sprites */
  npc: { width: 32, height: 32 },
  /** Depth sorting — align final sprites with these layers */
  depth: {
    floor: Depth.floor,
    /** Café-specific stack: `Depth.cafeWall` … `Depth.cafeVignette` — see `src/world/cafe/cafeDepth.ts` */
    decor: Depth.decor,
    furnitureMid: Depth.decor + 1,
    npc: Depth.npc,
    player: Depth.player,
    ui: Depth.ui,
  },
} as const;

/**
 * **Northern café palette** — painterly placeholders: block in shapes with these,
 * final art can push saturation and brush detail.
 */
export const NorthernCafePalette = {
  /** Floor — warm greige planks (key art: sun-washed wood) */
  floorA: W.floorA,
  floorB: W.floorB,
  /** Baseboard / wall implied edge */
  wallTrim: W.baseboard,
  wallTrimSoft: W.baseboardSoft,
  /** Counter face — honey oak */
  counterWood: 0x9b7349,
  counterHighlight: Pr.mapleAmber,
  counterShadow: 0x6b4e38,
  /** Espresso machine — cast body + “chrome” */
  machineBody: 0x3a3430,
  machinePanel: 0x2a2520,
  machineChrome: 0x9aa6b8,
  /** Photo frame + cool glass (window memory) */
  frameMatte: 0xd4c4b0,
  frameWood: 0x7a5c44,
  glassCool: Ac.borealCool,
  /** Door — exterior pine, frosted strip */
  doorWood: 0x4a3a32,
  doorGlass: 0xc9b89a,
  /** Player — cardigan + apron (readable at 32×32) */
  playerCardigan: 0x6b7d6e,
  playerCardiganLight: 0x8a9b8c,
  playerApron: 0xf0e4d4,
  playerApronShadow: 0xd8cbb8,
  /** NPC accents (rotate by index) */
  npcWarm: 0xc2786b,
  npcCool: 0x6b8fc2,
  npcPlum: 0x8f6bc2,
} as const;

/**
 * **Memory scene (grandmother / vignette):** Warmer and more intimate than the café —
 * honeyed umber, rose-gold candlelight, soft boreal window; dreamlike without going cold.
 */
export const MemoryScenePalette = {
  voidDeep: StyleTokens.memory.voidDeep,
  umberField: 0x322218,
  umberWarm: 0x4a3326,
  /** Mid-tone wash — maple / terracotta memory */
  roseUmber: 0x5c3d32,
  candlelight: 0xf5e0cc,
  /** Same as `candlelight` — string for Phaser.Text */
  candlelightStr: StyleTokens.memory.candlelightStr,
  /** Speaker / accent text */
  roseMistStr: StyleTokens.memory.roseMistStr,
  vignette: 0x0c0908,
  /** Faint “window” — slightly cooler for depth, still soft */
  windowGlow: 0x5a6278,
  /** Bloom / ember highlights */
  emberGold: 0xffc9a0,
  bloomRose: 0xf0a888,
  bloomHoney: 0xffe2c4,
} as const;

/**
 * **Food memory interlude** — warmer, more domestic than grandmother memory.
 * (SceneFoodMemory may import these when consolidated.)
 */
export const FoodMemoryPalette = {
  upper: 0x6b453c,
  lower: 0x4a3328,
  floorBand: 0x3d2820,
  vignette: 0x1a0e0c,
  speck: 0xffddbb,
} as const;

/** Short design rules — concept art tone → prototype (see `StyleTokens.conceptArt`) */
export const ArtRules = {
  shapes:
    'Rounded rectangles and soft silhouettes — illustrated softness, not crisp pixel edges.',
  edges:
    'Simulate paint with stacked alpha layers or gentle value steps; outlines only where machines need readability.',
  light:
    'Café: warm key from upper-left (maple rim on wood). Memory: candle-centered glow, heavier vignette, boreal glass cooler.',
  signage:
    'Handcrafted feeling: serif-forward UI (`StyleTokens.fonts`), warm paper panels, wood trim — not neon or flat corporate.',
  connection:
    'Characters and props feel lived-in; palette stays in cream–maple–wood harmony for emotional warmth.',
  scale:
    'All gameplay actors share the same foot baseline; 32×32 tile feel, ~22px collision core.',
  swap:
    'Keep texture keys in `PlaceholderTextureKey`; drop-in atlases should map frame names to these keys in preload.',
} as const;
