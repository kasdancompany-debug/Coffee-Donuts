import Phaser from 'phaser';
import { AudioKey } from './audioKeys';

export interface MemorySceneAudioHandles {
  stop(): void;
}

/**
 * Softer music bed + muffled room loop — only plays if keys were preloaded.
 */
export function startMemorySceneAudio(scene: Phaser.Scene): MemorySceneAudioHandles {
  const sounds: Phaser.Sound.BaseSound[] = [];

  const tryLoop = (key: string, volume: number): void => {
    if (!scene.cache.audio.exists(key)) return;
    const s = scene.sound.add(key, { loop: true, volume });
    sounds.push(s);
    s.play();
  };

  tryLoop(AudioKey.Music.memoryAmbient, 0.38);
  tryLoop(AudioKey.Sfx.memoryRoomMuffled, 0.2);

  return {
    stop(): void {
      for (const s of sounds) {
        s.stop();
        s.destroy();
      }
      sounds.length = 0;
    },
  };
}
