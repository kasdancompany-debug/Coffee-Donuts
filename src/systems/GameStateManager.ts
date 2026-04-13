import Phaser from 'phaser';
import type { GameStats, StatKey } from '../types/stats';
import type { DialogueStatDelta } from '../types/dialogueGraph';
import { DEFAULT_STATS } from '../data/stats/defaultStats';
import { RegistryKey } from '../config/constants';

/**
 * Single source of truth for run stats + light narrative flags mirrored in Phaser registry.
 * Listen to `changed` for UI; call `resetSlice()` when restarting the vertical slice.
 */
export class GameStateManager {
  readonly events = new Phaser.Events.EventEmitter();

  private stats: GameStats;

  constructor(private readonly game: Phaser.Game) {
    this.stats = { ...DEFAULT_STATS };
    this.syncRegistry();
  }

  get snapshot(): Readonly<GameStats> {
    return { ...this.stats };
  }

  setStat(key: StatKey, value: number): void {
    this.stats[key] = Math.max(0, value);
    this.emitChanged();
  }

  addStat(key: StatKey, delta: number): void {
    this.setStat(key, this.stats[key] + delta);
  }

  /** Apply deltas from data-driven dialogue (`trust` → communityTrust) */
  applyDialogueStatDeltas(d: DialogueStatDelta): void {
    if (d.belonging !== undefined) this.addStat('belonging', d.belonging);
    if (d.trust !== undefined) this.addStat('communityTrust', d.trust);
    if (d.culturalConfidence !== undefined) this.addStat('culturalConfidence', d.culturalConfidence);
  }

  /** After a completed serve dialogue */
  recordCustomerServed(options: { usedKindWord: boolean }): void {
    this.addStat('cash', 6);
    this.addStat('communityTrust', 2);
    this.addStat('belonging', 1);
    if (options.usedKindWord) {
      this.addStat('communityTrust', 2);
      this.addStat('belonging', 1);
    }
  }

  recordMemoryComplete(): void {
    this.addStat('belonging', 5);
    this.addStat('culturalConfidence', 4);
  }

  resetSlice(): void {
    this.stats = { ...DEFAULT_STATS };
    this.game.registry.set(RegistryKey.memoryComplete, false);
    this.game.registry.set(RegistryKey.customersServedTotal, 0);
    this.game.registry.set(RegistryKey.pendingReturnFromMemory, false);
    this.game.registry.set(RegistryKey.warmMemoryPlayed, false);
    this.game.registry.set(RegistryKey.introFirstDayPlayed, false);
    this.game.registry.set(RegistryKey.pendingReturnFromFoodMemory, false);
    this.syncRegistry();
    this.events.emit('changed', this.snapshot);
  }

  private syncRegistry(): void {
    this.game.registry.set(RegistryKey.gameStats, { ...this.stats });
  }

  private emitChanged(): void {
    this.syncRegistry();
    this.events.emit('changed', this.snapshot);
  }
}
