/**
 * Coffee & Donuts — **style tokens** (concept art tone)
 * ======================================================
 *
 * **Source:** Project key art for the café — warm Canadian small-town charm, honeyed
 * wood, cream plaster, maple and soft amber light, handcrafted painted-signage
 * personality, illustrated softness, and human-scale connection.
 *
 * **Rule:** Do **not** reproduce key art as in-game raster or trace it into sprites.
 * Use these tokens to **translate** mood: palette warmth, material read (wood/paper),
 * rounded softness, and emotional temperature — including memory scenes vs. café day.
 *
 * @see `STYLE_TOKENS.md` in the repo root for a human-readable guide.
 */
export const StyleTokens = {
  conceptArt: {
    summary:
      'Northern neighbourhood café: cream and warm greige walls, worn honey wood, maple-amber accents, soft boreal window coolness, steam and paper. Feels handcrafted and welcoming — not glossy or corporate.',
    pillars: [
      'Warmth of palette (cream, wood, maple, amber)',
      'Illustrated softness (rounded forms, no harsh outlines)',
      'Handcrafted signage feeling (serif-forward, stationery UI)',
      'Cozy Canadian small-town scale (local, intimate)',
      'Emotional warmth / human connection (readable, gentle contrast)',
    ] as const,
  },

  /** Hero palette — walls, light, wood species read */
  primary: {
    cream: 0xf5ede4,
    creamDeep: 0xe9dcc8,
    mapleAmber: 0xd4a060,
    mapleGlow: 0xecd4b4,
    honeyWood: 0xa87a4e,
    honeyWoodLight: 0xcb9a6e,
    espresso: 0x2a1f18,
    espressoSoft: 0x4a3a32,
  },

  /** Secondary accents — textiles, props, boreal glass */
  accent: {
    roseDusty: 0xbc8a85,
    roseWhisper: 0xddc4bc,
    oliveMuted: 0x6b7a62,
    oliveDeep: 0x4a5544,
    borealCool: 0x8b9bb0,
    steamMist: 0xf2ebe2,
  },

  /** Narrative UI — paper panels, wood trim, primary CTA */
  ui: {
    panelPaper: 0xf7f0e6,
    panelPaperDeep: 0xead9c4,
    panelPaperMuted: 0xf2e8d8,
    wood: 0x6e5240,
    woodDark: 0x4a3628,
    woodLight: 0x8f6f58,
    buttonPrimary: 0xc9a06c,
    buttonPrimaryDeep: 0xa67b4f,
    /** Full-screen dialogue dimmer base */
    veil: 0x1a1410,
    /** Bottom-weight on dialogue veil (layered draw) */
    veilLower: 0x2a221c,
    sage: 0x5a7a5e,
  },

  /** Phaser.Text-friendly strings where needed */
  text: {
    bodyInk: 0x3d3228,
    bodyInkStr: '#3d3228',
    mutedStr: '#6b5a4d',
    sepiaStr: '#6b5a4e',
    /** Stats / secondary UI (numeric uses hex) */
    sepiaInk: 0x7a6558,
    /** Speaker names, emphasis */
    speakerRoseStr: '#8f5f58',
    /** HUD hints, captions */
    labelWarmStr: '#6b5348',
  },

  /** Stacked “lift” shadows — alpha steps, base color */
  shadow: {
    base: 0x1a1410,
    lift: [0.14, 0.1, 0.08] as const,
    dialogueLift: [0.11, 0.08, 0.06] as const,
  },

  /** Procedural environment bands (café interior paint order) */
  world: {
    floorA: 0xe8d8c8,
    floorB: 0xdfd2c2,
    wallPlasterUpper: 0xf5ede4,
    wallPlasterMid: 0xe9dcc8,
    wallBandCool: 0xd8cfc4,
    wallBandWarm: 0xcdc2b6,
    wallWashSide: 0xcdc2b6,
    baseboard: 0x5c4a3e,
    baseboardSoft: 0x8b7358,
  },

  /** Grandmother memory — candle umber vs. café daylight */
  memory: {
    voidDeep: 0x140f0d,
    candlelightStr: '#f5e0cc',
    roseMistStr: '#e8b8a0',
    dialoguePaper: 0xf9eee4,
    dialoguePaperBand: 0xe8c4b0,
    dialogueFrame: 0xa67b6f,
    speakerWarmStr: '#d4a090',
  },

  /**
   * **Font pairing (direction)**
   * - **Display / signage:** Humanist serif — literary, “hand-set” headings without a novelty display face.
   * - **Body:** Transitional serif — warm, readable for dialogue at 17–18px.
   * - **In-world labels:** Same display stack; optional slight letter-spacing on short strings only.
   */
  fonts: {
    display:
      'Palatino Linotype, Book Antiqua, Palatino, "Source Serif 4", Georgia, serif',
    body: 'Georgia, Cambria, "Times New Roman", serif',
    signage:
      'Palatino Linotype, Book Antiqua, Palatino, "Source Serif 4", Georgia, serif',
  },
} as const;
