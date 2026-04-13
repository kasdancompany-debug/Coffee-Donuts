# Coffee & Donuts — style token guide

This document summarizes the **visual tone** translated from project key art (warm Canadian small-town café, honey wood, cream plaster, maple amber, handcrafted signage feeling, illustrated softness, human connection). **Canonical values** live in code: [`src/ui/styleTokens.ts`](src/ui/styleTokens.ts). Update that file first, then adjust any scene-specific palettes (`NorthernCafePalette`, `MemoryScenePalette`) if needed.

---

## Principles (tone, not literal art)

- **Do not** paste key art into gameplay or trace it into sprites.
- **Do** match **warmth**, **material read** (wood / paper / steam), **rounded softness**, and **serif-forward** UI so the prototype feels like the concept’s emotional temperature.

---

## Primary colors

| Token (code) | Hex | Role |
|--------------|-----|------|
| `StyleTokens.primary.cream` | `#f5ede4` | Wall wash, paper highlights |
| `StyleTokens.primary.creamDeep` | `#e9dcc8` | Plaster depth, aged paper |
| `StyleTokens.primary.mapleAmber` | `#d4a060` | Key warm accent, counter highlights |
| `StyleTokens.primary.mapleGlow` | `#ecd4b4` | Rim light, atmosphere |
| `StyleTokens.primary.honeyWood` | `#a87a4e` | Wood species read |
| `StyleTokens.primary.honeyWoodLight` | `#cb9a6e` | Wood face lift |
| `StyleTokens.primary.espresso` | `#2a1f18` | Deep brown ink, machine mass |
| `StyleTokens.primary.espressoSoft` | `#4a3a32` | Softer darks, door wood |

---

## Accent colors

| Token | Hex | Role |
|-------|-----|------|
| `accent.roseDusty` | `#bc8a85` | Terracotta rose — textiles, NPC accents |
| `accent.roseWhisper` | `#ddc4bc` | Light rose tints |
| `accent.oliveMuted` / `oliveDeep` | `#6b7a62` / `#4a5544` | Sage knit, plants, quiet contrast |
| `accent.borealCool` | `#8b9bb0` | Window glass, cool breathing room |
| `accent.steamMist` | `#f2ebe2` | Steam puffs |

---

## Panel colors (narrative UI)

Mapped to `NarrativeTheme.*` for Phaser — sourced from `StyleTokens.ui`.

| Role | Token path | Hex (approx.) |
|------|------------|----------------|
| Panel face | `ui.panelPaper` | `#f7f0e6` |
| Panel shadow / depth | `ui.panelPaperDeep` | `#ead9c4` |
| Secondary sheet | `ui.panelPaperMuted` | `#f2e8d8` |
| Wood trim | `ui.wood` / `woodLight` / `woodDark` | `#6e5240` / `#8f6f58` / `#4a3628` |

---

## Button colors

| State | Token path | Notes |
|-------|------------|--------|
| Primary fill | `ui.buttonPrimary` | `#c9a06c` maple CTA |
| Primary edge | `ui.buttonPrimaryDeep` | `#a67b4f` |
| Secondary | `ui.panelPaperMuted` | Quiet actions |
| Stroke | `ui.woodLight` | Hand-set chip edge |

---

## Text colors

| Role | Token path | Hex |
|------|------------|-----|
| Body | `text.bodyInk` / `bodyInkStr` | `#3d3228` |
| Muted / stats | `text.sepiaStr`, `text.sepiaInk` | `#6b5a4e` / `#7a6558` |
| Speaker | `text.speakerRoseStr` | `#8f5f58` |
| HUD hints | `text.labelWarmStr` | `#6b5348` |

---

## Shadow colors

| Role | Token path | Notes |
|------|------------|--------|
| Lift shadow base | `shadow.base` | `#1a1410` stacked alphas |
| Panel lift steps | `shadow.lift` | `[0.14, 0.1, 0.08]` |
| Dialogue panel | `shadow.dialogueLift` | Slightly softer |
| Full-screen veil | `ui.veil` + `ui.veilLower` | Dialogue dimmer |

---

## Font pairing (direction)

Defined in `StyleTokens.fonts`:

- **Display & signage:** Palatino / Book Antiqua / Source Serif 4 / Georgia — literary, “hand-set” headings without novelty display faces.
- **Body:** Georgia / Cambria / Times — warm, readable at 17–18px for dialogue.

`Fonts.display` and `Fonts.body` in [`src/ui/narrativeTheme.ts`](src/ui/narrativeTheme.ts) re-export these stacks.

---

## World vs. memory

- **Café day:** `NorthernCafePalette` + `CozyPalette` — greige floors, honey counter, boreal glass.
- **Memory:** `MemoryScenePalette` + `StyleTokens.memory` — candle umber, rose paper, softer veils (`drawMemoryVeilOverlay`).

---

## Related files

- [`src/ui/styleTokens.ts`](src/ui/styleTokens.ts) — **source of truth**
- [`src/ui/narrativeTheme.ts`](src/ui/narrativeTheme.ts) — UI colors + veil helpers
- [`src/ui/visualTheme.ts`](src/ui/visualTheme.ts) — `CozyPalette`, typography, spacing
- [`src/art/artDirection.ts`](src/art/artDirection.ts) — world + memory palettes, `ArtRules`
