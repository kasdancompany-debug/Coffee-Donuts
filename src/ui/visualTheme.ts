/**
 * Coffee & Donuts — cozy indie visual system (tokens + spacing + swap map)
 * =========================================================================
 *
 * **North star:** Concept art tone — warm Northern Canadian café: cream plaster,
 * honey wood, maple amber, muted olive, dusty rose, soft boreal glass. Painterly,
 * narrative-first. **Tokens:** `styleTokens.ts` is canonical; `CozyPalette` mirrors
 * world + accent for gameplay code.
 *
 * **Final art swap:** Replace procedural draws with `this.load.image` / atlases; keep
 * the same **layout rects** from `cafeLayout` / `PLACEHOLDER_CONTRACT`. Bind textures in
 * `ScenePreload` using keys listed in `AssetSwapKeys` (see below).
 */

/** Canonical style guide + concept alignment — import for new features */
export { StyleTokens } from './styleTokens';

/** Re-export narrative UI colors — dialogue/HUD should use these or CozyPalette */
export { NarrativeTheme, Fonts, Motion } from './narrativeTheme';

import { StyleTokens as S } from './styleTokens';

/** Extended warm palette — world + UI accents (all Canvas-safe hex numbers). */
export const CozyPalette = {
  cream: S.primary.cream,
  creamDeep: S.primary.creamDeep,
  espresso: S.primary.espresso,
  espressoSoft: S.primary.espressoSoft,
  honeyWood: S.primary.honeyWood,
  honeyWoodLight: S.primary.honeyWoodLight,
  mapleAmber: S.primary.mapleAmber,
  mapleGlow: S.primary.mapleGlow,
  oliveMuted: S.accent.oliveMuted,
  oliveDeep: S.accent.oliveDeep,
  roseDusty: S.accent.roseDusty,
  roseWhisper: S.accent.roseWhisper,
  borealCool: S.accent.borealCool,
  steamMist: S.accent.steamMist,
  /** Dialogue speaker accent (warm terracotta rose) */
  speakerRose: S.text.speakerRoseStr,
  /** HUD / secondary labels */
  labelWarm: S.text.labelWarmStr,
} as const;

/** Consistent spacing — align panels, bubbles, HUD */
export const CozySpacing = {
  panelPadding: 22,
  panelPaddingTight: 14,
  choiceGap: 10,
  hudMarginX: 12,
  hudMarginY: 12,
  hintBottom: 40,
  bubblePadX: 12,
  bubblePadY: 8,
} as const;

export const CozyRadius = {
  dialoguePanel: 20,
  paperButton: 12,
  hudBar: 14,
  orderBubble: 11,
  statChip: 10,
} as const;

export const CozyTypography = {
  dialogueSpeaker: '15px',
  dialogueBody: '17px',
  dialogueChoice: '15px',
  /** Top HUD — session headline */
  hudHeadline: '14px',
  /** Large served numerator */
  hudServed: '24px',
  hudServedDenom: '15px',
  /** Labels above vitals / served caption */
  hudCaption: '10px',
  /** Narrative stats row */
  hudVital: '13px',
  /** Tips emphasis */
  hudCash: '15px',
  bubbleOrder: '10px',
  worldLabel: '12px',
  memoryTitle: '22px',
  /** Memory-scene dialogue — room to breathe */
  memoryDialogueSpeaker: '15px',
  memoryDialogueBody: '18px',
} as const;

/**
 * **Asset swap keys** — preload PNG/WebP here; same logical regions as procedural art.
 * - `tex_cafe_floor` — optional full-floor texture (if set, skip plank draw in future).
 * - `tex_cafe_wall` — wall band behind counter.
 * - `tex_ui_paper_panel` — 9-slice dialogue panel (or keep procedural `drawPaperPanel`).
 * - `art_ph_player` / `art_ph_npc_*` — see `src/art/artDirection.ts`
 */
export const AssetSwapKeys = {
  cafeFloor: 'tex_cafe_floor',
  cafeWall: 'tex_cafe_wall',
  counterFront: 'tex_counter_front',
  espressoMachine: 'tex_espresso_machine',
  photoFrame: 'tex_photo_frame',
  uiPaperPanel: 'tex_ui_paper_panel',
} as const;
