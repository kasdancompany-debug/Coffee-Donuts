# Coffee & Donuts — narrative vertical slice

A small **Phaser 3 + TypeScript + Vite** demo: Li Hua runs a rural Northern Canadian café. The focus is **narrative, belonging, and light interaction** (not deep simulation).

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default: `http://localhost:5173`).

- **Production build:** `npm run build` → output in `dist/`
- **Preview build:** `npm run preview`

## Controls

- **WASD** — move Li Hua
- **E** — interact (counter, photo, door)
- **Click** — dialogue choices / continue

## Architecture

### Scenes

| Scene | Class | Role |
|--------|--------|------|
| Boot | `SceneBoot` | Registers `GameStateManager`, narrative flags, then starts Preload |
| Preload | `ScenePreload` | Asset loading (extend with atlases/audio) |
| Café day 1 | `SceneCafeDay1` | Top-down café, queue, interactions |
| Memory | `SceneMemory` | Memory vignette (dialogue data in `data/dialogue/`) |
| End day | `SceneEndDay` | Closing reflection |

### Systems

| System | Responsibility |
|--------|----------------|
| `PlayerController` | WASD movement, placeholder sprite |
| `InteractionManager` | E-key zones + prompts |
| `DialogueManager` | Modal dialogue + `onChoice` hooks |
| `CustomerManager` | Queue + NPC placeholders + serve dialogue wiring |
| `GameStateManager` | Stats + `Phaser.Events` for UI; mirrors snapshot to registry |
| `UiManager` | Hints, shift line, live stats |

### Data

| Path | Content |
|------|---------|
| `src/data/customers/customers.json` | Customer definitions (swap/extend without code) |
| `src/data/customers/definitions.ts` | Day-1 queue selection |
| `src/data/dialogue/orderDialogue.ts` | Counter serve script |
| `src/data/dialogue/memoryDialogue.ts` | Memory scene nodes |
| `src/data/dialogue/endDay.ts` | End screen copy |
| `src/data/dialogue/ui.sample.json` | UI strings (imported via `uiStrings.ts`) |
| `src/data/stats/defaultStats.ts` | Starting belonging, trust, confidence, cash |

### Stats

`GameStateManager` tracks **belonging**, **community trust**, **cultural confidence**, and **cash**. Serving customers and completing the memory scene applies deltas; UI updates on the `changed` event.

## Suggested play order

1. Serve guests at the **counter** (choose “Serve order” or “Add a kind word” for different stat bumps).
2. After the first guest, interact with the **photo** for the memory scene.
3. Finish the queue, then use the **door** for the end-of-day scene.
4. **Play the slice again** resets stats and narrative flags via `resetSlice()`.

## Swap placeholder art

- **Player:** `PlayerController` uses texture `player_placeholder` — preload your atlas and reuse the key.
- **NPCs:** `CustomerManager` generates `npc_<id>` — replace with loaded frames.
- **Environment:** `cafeLayout.ts` draws `Graphics`; layer images at `Depth` values from `config/constants.ts`.

## License

MIT (or your choice — not set by default).
